# frozen_string_literal: true

require_relative "test_helper"

# Comprueba la portada en los 5 idiomas: contacto, mapa, formulario,
# sugerencia de idioma y nombre de la marca.
class HomeTest < Minitest::Test
  include SiteHelpers

  def test_cada_idioma_muestra_los_datos_de_contacto_y_el_mapa
    HOME_PAGES.each do |idioma, pagina|
      doc = html(pagina)
      info = doc.at_css(".contact-info-inline")
      refute_nil info, "#{pagina} no muestra los datos de contacto"
      assert_includes info.css("a").map { |a| a["href"] }, "tel:#{empresa['telefono_enlace']}"
      assert_includes info.css("a").map { |a| a["href"] }, empresa.fetch("whatsapp_enlace")
      assert_nil info.ancestors("h1, h2, h3, h4, h5, h6").first, "Los datos de contacto no pueden ir dentro de un encabezado"

      mapa = doc.at_css(".contact-map iframe[data-consent-src]")
      refute_nil mapa, "Falta el mapa en #{pagina} (#{idioma})"
      assert_includes mapa["data-consent-src"], "output=embed"
      assert_includes mapa["data-consent-src"], "San+Ram"
    end
  end

  def test_el_formulario_no_desactiva_el_captcha
    HOME_PAGES.each_value do |pagina|
      captcha = html(pagina).at_css('form input[name="_captcha"]')
      assert(captcha.nil? || captcha["value"] != "false", "#{pagina} desactiva el captcha del formulario")
    end
  end

  def test_no_hay_dialogos_bloqueantes_del_navegador
    content_pages.each do |pagina|
      scripts = html(pagina).css("script").map(&:text).join("\n")
      refute_match(/\b(confirm|alert|prompt)\s*\(/, scripts, "#{pagina} usa un diálogo bloqueante del navegador")
    end
  end

  def test_la_portada_en_castellano_sugiere_el_idioma_sin_bloquear
    barra = html("index.html").at_css("#lang-suggestion")
    refute_nil barra, "Falta la sugerencia de idioma en la portada"
    assert barra.key?("hidden"), "La sugerencia de idioma debe estar oculta hasta que el script decida mostrarla"
  end

  def test_la_marca_se_escribe_igual_en_toda_la_web
    content_pages.each do |pagina|
      refute_includes File.read(site_path(pagina), encoding: "UTF-8"), "EmarElCampello",
                      "#{pagina} usa la marca antigua «EmarElCampello»"
    end
    assert_includes html("index.html").at_css("title").text, empresa.fetch("nombre_comercial")
  end
end
