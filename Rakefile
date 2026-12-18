# frozen_string_literal: true

require "rake/testtask"

desc "Construye la web con Jekyll en _site/"
task :build do
  sh "bundle exec jekyll build"
end

Rake::TestTask.new(:run_tests) do |t|
  t.libs << "test"
  t.test_files = FileList["test/**/*_test.rb"]
  t.warning = false
end

desc "Construye la web y ejecuta los tests (usa SITE_DIR=ruta para saltarte la construcción)"
task :test do
  Rake::Task[:build].invoke unless ENV["SITE_DIR"]
  Rake::Task[:run_tests].invoke
end

task default: :test
