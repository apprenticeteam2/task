require_relative 'task'

class TaskAPI < Grape::API
  format :json

  helpers do
    def session
      env['rack.session']
    end

    def current_user
      if session[:user_id].nil?
        # ユーザーがデータベースに存在しない場合、新しいユーザーを作成
        puts 'ユーザー存在しない'
        user_id = $task_manager.add_user
        session[:user_id] = user_id
      else
        # 既に存在するユーザーを取得
        puts session[:user_id]
        user = $task_manager.find_user(session[:user_id])
        puts user
        if user
          puts "ユーザー#{user['id']}がログインしました"
          user['id']
        else
          puts 'セッションのユーザーIDに対応するユーザーがデータベースに存在しない'
          session.delete(:user_id)
          user_id = $task_manager.add_user
          session[:user_id] = user_id
        end
      end
    end

    def get_user_id_by_task_id(task_id)
      $task_manager.find_task(task_id)['user_id']
    end

    def validate_user!(user_id)
      error!('Forbidden', 403) unless current_user == user_id.to_i
    end
  end

  resource :api do
    # タスク取得 *erbなら使わない
    # get :tasks do
    #   tasks_array = $task_manager.get_tasks.map do |task|
    #     {
    #       id: task['id'],
    #       name: task['name'],
    #       start_time: task['start_time'],
    #       end_time: task['end_time'],
    #       completed: task['completed']
    #     }
    #   end
    #   tasks_array
    # end
    resource :task do
      # タスク追加
      post do
        user_id = current_user
        task_name = params['name']
        start_time = Time.parse(params['start_time'])
        end_time = Time.parse(params['end_time'])
        $task_manager.add_task(user_id, task_name, start_time, end_time)
        redirect '/', permanent: true
      end

      # 今日のタスクの完了情報を取得
      get :complete do
        user_id = current_user
        data = $task_manager.get_todays_task_status(user_id)
        status 200
        { task_status: data }
      rescue StandardError => e
        status 400
        { error: e.message }
      end

      route_param :id do
        before do
          user_id = get_user_id_by_task_id(params[:id])
          validate_user!(user_id)
        end

        patch :complete do
          task_id = params[:id]
          is_task_completed = params['completed']
          data = $task_manager.update_task_completed(task_id, is_task_completed)
          status 200
          { completed: data }
        rescue StandardError => e
          status 400
          { error: e.message }
        end

        # formではgetかpostしか使えないためメソッドオーバーライド
        post do
          task_id = params[:id]
          case params['_method']
          when 'PATCH'
            task_name = params['task_name']
            start_time = Time.parse(params['start_time'])
            end_time = Time.parse(params['end_time'])
            $task_manager.edit_task(task_id, task_name, start_time, end_time)
            redirect '/', permanent: true
          when 'DELETE'
            $task_manager.delete_task(task_id)
            redirect '/', permanent: true
          end
        end
      end
    end
  end
end
