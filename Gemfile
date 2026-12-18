# After any change to the Gemfile, run `bundle update`.
# GitHub Pages builds the published site with its own versions; this Gemfile is
# for local development and for the tests (`bundle exec rake test`).
source "https://rubygems.org"

gem "jekyll", "~> 4.3"
gem "jekyll-remote-theme"
gem "logger"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.6"
  gem "jekyll-sitemap", "~> 1.4"
end

group :test do
  gem "minitest", "~> 5.25"
  gem "nokogiri", "~> 1.16"
  gem "rake", "~> 13.0"
end

# Uncomment the following line if developing on Windows:
# Performance-booster for watching directories on Windows
# gem "wdm", ">= 0.1.0" if Gem.win_platform?
