# frozen_string_literal: true

require_relative "test_helper"

# Comprueba que el aviso legal, la política de privacidad y la de cookies
# existen y contienen la información que exigen la LSSI-CE y el RGPD.
class LegalPagesTest < Minitest::Test
  include SiteHelpers

  def test_las_tres_paginas_legales_existen
    legal.fetch("paginas").each do |nombre, ruta|
      assert site_file?(ruta), "Falta la página legal '#{nombre}' en #{ruta}"
    end
  end

  def test_aviso_legal_identifica_al_titular_segun_la_lssi
    contenido = text(legal["paginas"]["aviso_legal"])

    %w[razon_social cif domicilio telefono email dominio].each do |campo|
      assert_includes contenido, empresa.fetch(campo), "El aviso legal no muestra '#{campo}'"
    end
    assert_includes contenido, "34/2002", "El aviso legal debe citar la LSSI-CE (Ley 34/2002)"
  end

  def test_aviso_legal_muestra_los_datos_registrales_si_estan_configurados
    contenido = text(legal["paginas"]["aviso_legal"])
    registro = empresa.fetch("registro_mercantil").to_s.strip

    if registro.empty?
      refute_includes contenido, "Datos registrales", "No debe aparecer una línea de datos registrales vacía"
    else
      assert_includes contenido, registro, "El aviso legal no muestra los datos del Registro Mercantil"
    end
  end

  def test_politica_de_privacidad_incluye_la_informacion_del_articulo_13_rgpd
    contenido = text(legal["paginas"]["privacidad"])

    assert_includes contenido, empresa.fetch("razon_social")
    assert_includes contenido, empresa.fetch("cif")
    assert_includes contenido, empresa.fetch("email")
    [
      "Responsable del tratamiento",
      "Para qué usamos tus datos",
      "Base legal",
      "Cuánto tiempo conservamos tus datos",
      "A quién comunicamos tus datos",
      "Transferencias internacionales",
      "Tus derechos"
    ].each do |seccion|
      assert_includes contenido, seccion, "Falta la sección '#{seccion}' en la política de privacidad"
    end
    %w[acceso rectificación supresión oposición limitación portabilidad].each do |derecho|
      assert_includes contenido, derecho, "La política de privacidad no menciona el derecho de #{derecho}"
    end
    assert_includes contenido, "Agencia Española de Protección de Datos"
  end

  def test_politica_de_privacidad_lista_todos_los_proveedores
    contenido = text(legal["paginas"]["privacidad"])

    legal.fetch("proveedores").each do |proveedor|
      assert_includes contenido, proveedor.fetch("nombre"), "No se informa del proveedor #{proveedor['nombre']}"
    end
  end

  def test_politica_de_cookies_explica_todas_las_cookies_que_crea_la_web
    contenido = text(legal["paginas"]["cookies"])
    nombres = cookies_creadas_por_la_web

    refute_empty nombres, "No se ha encontrado ninguna cookie en el código; revisa el test"
    nombres.each do |cookie|
      assert_includes contenido, cookie, "La cookie '#{cookie}' se usa en la web pero no aparece en la política de cookies"
    end
    assert_includes contenido, "Google Maps", "La política de cookies debe explicar las cookies de Google Maps"
  end

  def test_paginas_legales_tienen_fecha_de_actualizacion
    legal.fetch("paginas").each_value do |ruta|
      assert_includes text(ruta), legal.fetch("actualizado"), "#{ruta} no muestra la fecha de actualización"
    end
  end

  def test_urls_antiguas_redirigen_a_las_nuevas
    {
      "lopd.html" => legal["paginas"]["privacidad"],
      "lopd-ca.html" => legal["paginas"]["privacidad"],
      "legal.html" => legal["paginas"]["cookies"],
      "legal-en.html" => legal["paginas"]["cookies"],
      "legal-de.html" => legal["paginas"]["cookies"],
      "legal-fr.html" => legal["paginas"]["cookies"],
      "legal-ca.html" => legal["paginas"]["cookies"]
    }.each do |antigua, nueva|
      refresh = html(antigua).at_css('meta[http-equiv="refresh"]')
      refute_nil refresh, "#{antigua} debería redirigir"
      assert_match(/url=#{Regexp.escape(nueva)}\z/, refresh["content"], "#{antigua} no redirige a #{nueva}")
    end
  end

  private

  # Nombres de cookies que el código de la web escribe con setCookie('x', ...)
  # o document.cookie = 'x=...'. Se excluyen las de terceros que solo se borran.
  def cookies_creadas_por_la_web
    fuentes = Dir.glob(File.join(SiteHelpers::ROOT, "{_includes,_layouts}", "**", "*.html")) +
              Dir.glob(File.join(SiteHelpers::ROOT, "*.md"))
    fuentes.flat_map do |fichero|
      codigo = File.read(fichero, encoding: "UTF-8")
      # Solo páginas de Jekyll (con front matter); no documentación como AGENTS.md.
      next [] if fichero.end_with?(".md") && !codigo.start_with?("---")

      codigo.scan(/setCookie\(\s*['"]([A-Za-z0-9_]+)['"]/).flatten +
        codigo.scan(/document\.cookie\s*=\s*['"]([A-Za-z0-9_]+)=(?!;)/).flatten
    end.uniq.sort
  end
end
