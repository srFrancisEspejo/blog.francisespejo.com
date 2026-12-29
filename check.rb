require "json"
require "uri"
require "cgi"

Dir.chdir("_site") do
  %w[index.html categorias/index.html etiquetas/index.html archivo/index.html
     sobre-mi/index.html 404.html rss.xml sitemap.xml robots.txt assets/f.svg].each do |file|
    abort "Missing #{file}" unless File.file?(file) && File.size?(file)
  end

  pages = Dir.glob("**/*.html").to_h { |file| [file, File.read(file, encoding: "UTF-8")] }
  pages.each do |file, html|
    abort "Expected one h1 in #{file}" unless html.scan(/<h1\b/).size == 1
    abort "Missing canonical in #{file}" unless html.include?('rel="canonical"')
    schema = html[/<script type="application\/ld\+json">(.*?)<\/script>/m, 1]
    JSON.parse(schema || "")
    html.scan(/(?:href|src)="(\/[^"]*)"/).flatten.each do |url|
      next if url.start_with?("//")
      path, fragment = URI::DEFAULT_PARSER.unescape(CGI.unescapeHTML(url)).split("#", 2)
      target = path.delete_prefix("/").split("?").first.to_s
      target += "index.html" if target.empty? || target.end_with?("/")
      abort "#{file}: missing #{target}" unless File.file?(target)
      if fragment && pages[target] && !pages[target].include?(%Q(id="#{fragment}"))
        abort "#{file}: missing anchor #{url}"
      end
    end
  end
  puts "Checked #{pages.size} pages"
end
