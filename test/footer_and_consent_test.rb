# frozen_string_literal: true

require_relative "test_helper"

# Comprueba que cualquier visitante puede llegar a los textos legales desde
# cualquier página, en todos los idiomas, y que el formulario y los contenidos
# de terceros respetan el consentimiento.
class FooterAndConsentTest < Minitest::Test
  include SiteHelpers

  def test_todas_las_paginas_enlazan_a_los_textos_legales_en_el_pie
    paginas = content_pages
    assert_operator paginas.size, :>=, 9, "Se esperaban al menos 9 páginas (5 portadas, 3 legales y 404)"

    paginas.each do |pagina|
      footer = html(pagina).at_css("footer#footer")
      refute_nil footer, "#{pagina} no tiene pie de página"
      hrefs = footer.css("a").map { |a| a["href"] }
      legal.fetch("paginas").each do |nombre, ruta|
        assert_includes hrefs, ruta, "El pie de #{pagina} no enlaza a '#{nombre}' (#{ruta})"
      end
      refute_nil footer.at_css('[data-legal-link="configurar-cookies"]'), "#{pagina} no permite cambiar las cookies"
    end
  end

  def test_el_pie_esta_traducido_en_cada_idioma
    HOME_PAGES.each do |idioma, pagina|
      textos = legal.fetch("i18n").fetch(idioma)
      footer = html(pagina).at_css("footer#footer").text
      %w[aviso_legal privacidad cookies].each do |clave|
        assert_includes footer, textos.fetch(clave), "El pie de #{pagina} no está en #{idioma} (#{clave})"
      end
    end
  end

  def test_la_portada_declara_el_idioma_correcto
    HOME_PAGES.each do |idioma, pagina|
      assert_equal idioma, html(pagina).at_css("html")["lang"], "#{pagina} debería declarar lang=\"#{idioma}\""
    end
  end

  def test_los_textos_traducidos_tienen_las_mismas_claves_en_todos_los_idiomas
    claves_es = legal.fetch("i18n").fetch("es").keys.sort
    LANGUAGES.each do |idioma|
      assert_equal claves_es, legal.fetch("i18n").fetch(idioma).keys.sort, "Faltan o sobran textos en '#{idioma}'"
    end
  end

  def test_el_formulario_exige_aceptar_la_politica_de_privacidad
    HOME_PAGES.each do |idioma, pagina|
      doc = html(pagina)
      form = doc.at_css('form[action*="formsubmit.co"]')
      refute_nil form, "#{pagina} no tiene formulario de contacto"

      casilla = form.at_css('input[type="checkbox"]#privacy-accept')
      refute_nil casilla, "El formulario de #{pagina} no tiene la casilla de privacidad"
      assert casilla.key?("required"), "La casilla de privacidad de #{pagina} debe ser obligatoria"
      refute casilla.key?("checked"), "La casilla de privacidad de #{pagina} no puede venir marcada"

      etiqueta = form.at_css('label[for="privacy-accept"]')
      refute_nil etiqueta, "La casilla de #{pagina} no tiene etiqueta"
      assert_includes etiqueta.css("a").map { |a| a["href"] }, legal["paginas"]["privacidad"],
                      "La casilla de #{pagina} no enlaza a la política de privacidad (#{idioma})"
    end
  end

  def test_el_formulario_muestra_la_informacion_basica_de_proteccion_de_datos
    HOME_PAGES.each do |idioma, pagina|
      info = html(pagina).at_css(".privacy-info")
      refute_nil info, "#{pagina} no muestra la información básica de protección de datos"
      assert_includes info.text, empresa.fetch("razon_social"), "Falta el responsable en #{pagina} (#{idioma})"
    end
  end

  def test_google_maps_no_se_carga_sin_consentimiento
    content_pages.each do |pagina|
      html(pagina).css("iframe").each do |iframe|
        src = iframe["src"].to_s
        refute_match(/google\./, src, "#{pagina} carga #{src} antes de que el usuario acepte las cookies")
      end
    end
  end

  def test_no_se_cargan_servicios_de_terceros_que_rastrean_sin_consentimiento
    content_pages.each do |pagina|
      doc = html(pagina)
      recursos = doc.css("link[href], script[src]").map { |n| n["href"] || n["src"] }
      recursos.each do |url|
        refute_match(/fonts\.googleapis\.com|googletagmanager\.com|google-analytics\.com/, url,
                     "#{pagina} carga #{url}, que envía datos a Google sin consentimiento")
      end
    end
  end

  def test_el_banner_de_cookies_aparece_en_todas_las_paginas
    content_pages.each do |pagina|
      banner = html(pagina).at_css("#cookie-banner")
      refute_nil banner, "#{pagina} no incluye el banner de cookies"
      assert_includes banner.css("a").map { |a| a["href"] }, legal["paginas"]["cookies"]
      assert_equal 2, banner.css("button").size, "El banner debe permitir aceptar y rechazar con el mismo esfuerzo"
    end
  end

  def test_los_enlaces_internos_apuntan_a_paginas_que_existen
    content_pages.each do |pagina|
      html(pagina).css("a[href^='/']").each do |a|
        ruta = a["href"].split("#").first.split("?").first
        next if ruta.nil? || ruta.empty?

        destino = ruta.end_with?("/") ? "#{ruta}index.html" : ruta
        assert site_file?(destino), "#{pagina} enlaza a #{a['href']}, que no existe"
      end
    end
  end

  def test_no_se_publican_ficheros_internos
    ["INFORME WEB.doc", "README.md", "Gemfile", "Rakefile", "test/test_helper.rb", "AGENTS.md", "CLAUDE.md",
     "assets/lopd.pdf"].each do |interno|
      refute site_file?(interno), "#{interno} no debería publicarse en la web"
    end
    refute File.directory?(site_path("vendor")), "La carpeta vendor/ no debería publicarse"
  end
end
