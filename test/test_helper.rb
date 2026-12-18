# frozen_string_literal: true

# Utilidades comunes para los tests de la web.
#
# Los tests trabajan sobre la web ya construida por Jekyll (por defecto en
# _site/). Ejecuta `bundle exec rake test`, que construye la web y lanza los
# tests, o define SITE_DIR para apuntar a otra carpeta ya construida.

require "minitest/autorun"
require "nokogiri"
require "yaml"

module SiteHelpers
  ROOT = File.expand_path("..", __dir__)
  SITE_DIR = File.expand_path(ENV.fetch("SITE_DIR", File.join(ROOT, "_site")))
  LANGUAGES = %w[es en de fr ca].freeze
  HOME_PAGES = {
    "es" => "index.html",
    "en" => "en/index.html",
    "de" => "de/index.html",
    "fr" => "fr/index.html",
    "ca" => "ca/index.html"
  }.freeze

  def self.legal_data
    @legal_data ||= YAML.safe_load(File.read(File.join(ROOT, "_data", "legal.yml"), encoding: "UTF-8"))
  end

  def legal
    SiteHelpers.legal_data
  end

  def empresa
    legal.fetch("empresa")
  end

  def site_path(relative)
    File.join(SITE_DIR, relative.sub(%r{\A/}, ""))
  end

  def site_file?(relative)
    File.file?(site_path(relative))
  end

  def html(relative)
    path = site_path(relative)
    assert File.file?(path), "No existe #{relative} en la web construida (#{SITE_DIR})"
    Nokogiri::HTML(File.read(path, encoding: "UTF-8"), nil, "UTF-8")
  end

  def text(relative)
    html(relative).text.gsub(/\s+/, " ")
  end

  # Páginas HTML completas (con <body> y diseño), excluyendo redirecciones.
  def content_pages
    Dir.glob(File.join(SITE_DIR, "**", "*.html")).map { |f| f.delete_prefix("#{SITE_DIR}/") }
       .reject { |f| f.start_with?("assets/") }
       .reject { |f| redirect_page?(f) }
       .sort
  end

  def redirect_page?(relative)
    !html(relative).at_css('meta[http-equiv="refresh"]').nil?
  end
end

unless File.directory?(SiteHelpers::SITE_DIR)
  abort "No se encuentra la web construida en #{SiteHelpers::SITE_DIR}. " \
        "Ejecuta `bundle exec rake test` (construye la web antes de los tests)."
end
