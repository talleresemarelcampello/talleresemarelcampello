# frozen_string_literal: true

require_relative "test_helper"

# Comprueba que los buscadores ven el dominio correcto y solo las páginas reales.
class SeoTest < Minitest::Test
  include SiteHelpers

  DOMINIO = "https://talleresemarelcampello.es"

  def test_las_urls_canonicas_usan_el_dominio_publico
    content_pages.each do |pagina|
      canonical = html(pagina).at_css('link[rel="canonical"]')
      refute_nil canonical, "#{pagina} no tiene URL canónica"
      assert canonical["href"].start_with?("#{DOMINIO}/"), "#{pagina} tiene canónica #{canonical['href']}"
    end
  end

  def test_el_dominio_coincide_con_el_cname
    cname = File.read(File.join(SiteHelpers::ROOT, "CNAME")).strip
    assert_equal "https://#{cname}", DOMINIO
  end

  def test_hay_sitemap_con_las_paginas_reales_y_sin_redirecciones
    sitemap = File.read(site_path("sitemap.xml"), encoding: "UTF-8")
    urls = sitemap.scan(%r{<loc>([^<]+)</loc>}).flatten

    ["#{DOMINIO}/", "#{DOMINIO}/en/", "#{DOMINIO}#{legal['paginas']['aviso_legal']}"].each do |url|
      assert_includes urls, url, "Falta #{url} en el sitemap"
    end
    urls.each do |url|
      refute_match(%r{/(lopd(-ca)?|legal(-[a-z]{2})?|404)\.html\z}, url, "#{url} no debería estar en el sitemap")
    end
  end

  def test_robots_txt_apunta_al_sitemap
    robots = File.read(site_path("robots.txt"), encoding: "UTF-8")
    assert_includes robots, "Sitemap: #{DOMINIO}/sitemap.xml"
  end

  def test_la_pagina_404_esta_en_castellano
    assert_includes text("404.html"), "Página no encontrada"
  end
end
