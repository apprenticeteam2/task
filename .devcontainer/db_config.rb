require_relative 'task'
require 'dotenv'
Dotenv.load
$task_manager = TaskManager.new(ENV['MYSQL_HOST'], ENV['MYSQL_ROOT_USER'], ENV['MYSQL_ROOT_PASSWORD'], ENV['MYSQL_DATABASE'])
