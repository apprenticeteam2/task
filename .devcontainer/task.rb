require 'mysql2'
require 'erb'
require 'cgi'
require 'time'

def format_time(datetime_str)
  datetime = Time.parse(datetime_str)
  datetime.strftime('%H:%M')
end

class TaskManager
  def initialize(host, username, password, database)
    max_attempts = 10
    sleep_time = 3

    max_attempts.times do |attempt|
      @client = Mysql2::Client.new(host: host, username: username, password: password, database: database)
      puts 'データベースの接続に成功しました。'
      break # 接続成功したらループを抜ける
    rescue Mysql2::Error => e
      puts "データベースへの接続に失敗しました。リトライします... (#{attempt + 1}/#{max_attempts})"
      if attempt < max_attempts - 1
        sleep(sleep_time) # 指定した秒数待機
      else
        puts 'データベースへの接続に失敗しました。終了します。'
        raise e
      end
    end
  end

  def add_user
    query = 'INSERT INTO users VALUES()'
    @client.query(query)
    user_id = @client.last_id
    puts "ユーザー#{user_id}の追加に成功しました。"
    user_id
  rescue Mysql2::Error => e
    puts "ユーザーの追加に失敗しました: #{e.message}"
  end

  def find_user(user_id)
    query = 'SELECT id FROM users WHERE id = ?'
    user = @client.prepare(query).execute(user_id).first
    if user
      puts "ユーザー#{user_id}の取得に成功しました"
    else
      puts "ユーザー#{user_id}は見つかりませんでした"
    end
    user
  rescue Mysql2::Error => e
    puts "ユーザー#{user_id}の取得に失敗しました: #{e.message}"
  end

  def get_tasks(user_id)
    query =  %{SELECT t.id, t.user_id, t.name, t.start_time, t.end_time, h.completed FROM tasks AS t
                LEFT JOIN (
                    SELECT * FROM history WHERE completed_date = CURDATE()
                ) AS h
                  ON t.id = h.task_id
                WHERE t.user_id = ?
                  AND t.visible = TRUE
                ORDER BY ABS(TIMESTAMPDIFF(SECOND, start_time, NOW()))}
    tasks = @client.prepare(query).execute(user_id)
    puts 'aa'
    if tasks
      puts 'タスクの取得に成功しました。'
    else
      puts 'タスクは見つかりませんでした。'
    end
    # return @tasks.to_a
    # DATETIME型をSTRINGに変換
    tasks.each do |row|
      row['start_time'] = row['start_time'].strftime('%H:%M')
      row['end_time'] = row['end_time'].strftime('%H:%M')
    end
    tasks.to_a
  rescue Mysql2::Error => e
    puts "タスクの取得に失敗しました: #{e.message}"
  end

  def get_task_history_by_date(user_id, date)
    query =  %{SELECT t.id, t.user_id, t.name, t.start_time, t.end_time, h.completed FROM tasks AS t
                INNER JOIN (
                    SELECT * FROM history WHERE completed_date = ?
                ) AS h
                  ON t.id = h.task_id
                WHERE t.user_id = ?}
    tasks = @client.prepare(query).execute(date, user_id)
    if tasks
      puts 'タスク履歴の取得に成功しました。'
    else
      puts 'タスク履歴は見つかりませんでした。'
    end
    tasks.each do |row|
      row['start_time'] = row['start_time'].strftime('%H:%M')
      row['end_time'] = row['end_time'].strftime('%H:%M')
    end
    tasks.to_a
  rescue Mysql2::Error => e
    puts "タスク履歴の取得に失敗しました: #{e.message}"
  end

  def get_todays_task_status(user_id)
    query = %{SELECT t.id, t.user_id, t.name, h.completed FROM tasks AS t
              LEFT JOIN history AS h
                ON t.id = h.task_id
              WHERE t.user_id = 1
                AND DATE(t.completed_date) = CURDATE()}
    tasks = @client.prepare(query).execute(user_id)
    puts 'タスクのステータス取得に成功しました。'
    tasks
  rescue Mysql2::Error => e
    puts "タスクのステータス取得に失敗しました: #{e.message}"
  end

  def add_task(user_id, task_name, start_time, end_time)
    query = 'INSERT INTO tasks (user_id, name, start_time, end_time) VALUES(?, ?, ?, ?)'
    @client.prepare(query).execute(user_id, task_name, start_time, end_time)
    puts 'タスクの追加に成功しました。'
  rescue Mysql2::Error => e
    puts "タスクの追加に失敗しました: #{e.message}"
  end

  def find_task(task_id)
    query = 'SELECT id, user_id, name, start_time, end_time FROM tasks WHERE id = ?;'
    task = @client.prepare(query).execute(task_id).first
    if task
      puts "タスク#{task_id}の取得に成功しました"
    else
      puts "タスク#{task_id}は見つかりませんでした"
    end
    puts task
    task
  rescue Mysql2::Error => e
    puts "タスク#{task_id}の取得に失敗しました: #{e.message}"
  end

  def edit_task(task_id, task_name, start_time, end_time)
    query = 'UPDATE tasks SET name = ?, start_time = ?, end_time = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    @client.prepare(query).execute(task_name, start_time, end_time, task_id)
    puts "タスク#{task_id}の編集に成功しました。"
  rescue Mysql2::Error => e
    puts "タスク#{task_id}の編集に失敗しました: #{e.message}"
  end

  def delete_task(task_id)
    query = 'UPDATE tasks SET visible = FALSE WHERE id = ?'
    @client.prepare(query).execute(task_id)
    puts "タスク#{task_id}の削除に成功しました。"
  rescue Mysql2::Error => e
    puts "タスク#{task_id}の削除に失敗しました: #{e.message}"
  end

  def update_task_completed(task_id, is_task_completed)
    query = %Q{INSERT INTO history (task_id, completed, completed_date) VALUES (?, ?, CURDATE())
             ON DUPLICATE KEY UPDATE
                completed = VALUES(completed),
                completed_at = CURRENT_TIMESTAMP}
    @client.prepare(query).execute(task_id, is_task_completed)
    puts "タスク#{task_id}成否のアップデートに成功しました。"
    is_task_completed
  rescue Mysql2::Error => e
    puts "タスク#{task_id}成否のアップデートに失敗しました: #{e.message}"
  end
end
