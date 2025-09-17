import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Bot,
  Clock,
  DollarSign,
  TrendingUp,
  Zap,
  Target,
  Users,
  Globe,
  CheckCircle,
  X,
  Sparkles,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/20 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 card-enhanced">
        <div className="container mx-auto px-4 py-1 md:py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2 md:space-x-3">
            <img src="/iamen-logo-new.png" alt="IAmen AGENCY Logo" className="h-6 md:h-8 w-auto object-contain" />
            <span className="text-base md:text-xl font-bold text-foreground">IAmen AGENCY</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#servicios" className="text-muted-foreground hover:text-primary transition-colors">
              Servicios
            </a>
            <a href="#diferenciadores" className="text-muted-foreground hover:text-primary transition-colors">
              ¿Por qué nosotros?
            </a>
            <a href="#contacto" className="text-muted-foreground hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary text-xs md:text-sm px-2 md:px-3 py-1.5 md:py-2">
            Comenzar ahora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <Badge className="mb-6 bg-secondary/80 text-white border-secondary/50 backdrop-blur-sm">
            Revolucionando el marketing digital con IA
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            <span className="text-foreground">Ahorra tiempo,</span>{" "}
            <span className="text-primary glow-primary">reduce costos,</span>{" "}
            <span className="text-secondary glow-secondary">escala resultados</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Transformamos tu negocio con inteligencia artificial aplicada al marketing digital. Resultados reales en
            Colombia y Latinoamérica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary">
              Solicitar consulta gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10 bg-background/50 backdrop-blur-sm"
            >
              Ver casos de éxito
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center card-enhanced">
              <CardHeader>
                <Clock className="h-12 w-12 text-secondary mx-auto mb-4 glow-secondary" />
                <CardTitle className="text-foreground">Velocidad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Sitios web, funnels y contenido listos en horas, no meses</p>
              </CardContent>
            </Card>
            <Card className="text-center card-enhanced">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-secondary mx-auto mb-4 glow-secondary" />
                <CardTitle className="text-foreground">Ahorro</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Costos mucho menores que las agencias tradicionales</p>
              </CardContent>
            </Card>
            <Card className="text-center card-enhanced">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-secondary mx-auto mb-4 glow-secondary" />
                <CardTitle className="text-foreground">Resultados</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ventas reales, crecimiento de comunidad y posicionamiento digital
                </p>
              </CardContent>
            </Card>
            <Card className="text-center card-enhanced">
              <CardHeader>
                <Bot className="h-12 w-12 text-secondary mx-auto mb-4 glow-secondary" />
                <CardTitle className="text-foreground">Automatización</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Publicidad y optimización 24/7 con inteligencia artificial</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Nuestros Servicios</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluciones completas impulsadas por inteligencia artificial para hacer crecer tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/ai-content-dashboard.png"
                  preload="metadata"
                >
                  <source src="/videos/contenido-ia.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <Zap className="h-10 w-10 text-primary mb-4 glow-primary" />
                <CardTitle className="text-foreground">Producción masiva de contenido con IA</CardTitle>
                <CardDescription>
                  Crea cientos de assets (videos, imágenes, copys publicitarios) en minutos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Videos automatizados para redes sociales
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Copys publicitarios optimizados
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Imágenes y gráficos personalizados
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo "/videos/contenido-ia.mp4" o actualiza
                    la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/marketing-strategy-dashboard-analytics.jpg"
                  preload="metadata"
                >
                  <source src="/videos/estrategias-personalizadas.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-4 glow-primary" />
                <CardTitle className="text-foreground">Estrategias personalizadas</CardTitle>
                <CardDescription>
                  Adaptadas a cada industria, nada genérico. Resultados medibles y escalables
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Análisis profundo de tu mercado
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    KPIs específicos por industria
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Optimización continua con IA
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo
                    "/videos/estrategias-personalizadas.mp4" o actualiza la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/social-media-community-management-interface.jpg"
                  preload="metadata"
                >
                  <source src="/videos/gestion-comunidades.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mx-auto mb-4 glow-primary" />
                <CardTitle className="text-foreground">Gestión de comunidades</CardTitle>
                <CardDescription>Construcción y crecimiento de audiencias comprometidas con tu marca</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Engagement automatizado inteligente
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Análisis de sentimientos en tiempo real
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Crecimiento orgánico sostenible
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo "/videos/gestion-comunidades.mp4" o
                    actualiza la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/modern-website-funnel-conversion-optimization.jpg"
                  preload="metadata"
                >
                  <source src="/videos/sitios-web-funnels.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <Globe className="h-10 w-10 text-primary mb-4 glow-primary" />
                <CardTitle className="text-foreground">Sitios web y funnels</CardTitle>
                <CardDescription>Desarrollo rápido de páginas optimizadas para conversión y ventas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Diseño responsive y rápido
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Optimización de conversión con IA
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Integración con herramientas de pago
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo "/videos/sitios-web-funnels.mp4" o
                    actualiza la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/automated-advertising-campaign-dashboard-ai-optimi.jpg"
                  preload="metadata"
                >
                  <source src="/videos/publicidad-automatizada.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-4 glow-primary" />
                <CardTitle className="text-foreground">Publicidad automatizada</CardTitle>
                <CardDescription>
                  Campañas que se optimizan solas usando machine learning y datos reales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Optimización de presupuesto en tiempo real
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Segmentación inteligente de audiencias
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    A/B testing automatizado
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo "/videos/publicidad-automatizada.mp4" o
                    actualiza la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  controls
                  poster="/digital-transformation-business-growth-analytics.jpg"
                  preload="metadata"
                >
                  <source src="/videos/transformacion-completa.mp4" type="video/mp4" />
                  <source src="https://www.youtube.com/embed/VIDEO_ID_AQUI" type="video/youtube" />
                  Tu navegador no soporta el elemento de video.
                </video>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CheckCircle className="h-10 w-10 text-primary mb-4 glow-primary" />
                <CardTitle className="text-foreground">Transformación completa</CardTitle>
                <CardDescription>
                  No servicios aislados, sino una transformación integral de tu presencia digital
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Auditoría completa de tu negocio
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Implementación paso a paso
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Soporte y seguimiento continuo
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground">
                    <strong>Para cambiar el video:</strong> Reemplaza el archivo "/videos/transformacion-completa.mp4" o
                    actualiza la URL de YouTube en el código fuente.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-secondary/80 text-white border-secondary/50 backdrop-blur-sm">
              La diferencia es clara
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Agencia Tradicional vs IAmen AGENCY</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubre por qué las empresas están migrando hacia el futuro del marketing digital
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block">
            <div className="card-enhanced rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 bg-muted/30 border-b border-border/20">
                <div className="p-6 font-semibold text-foreground border-r border-border/20">Área / Función</div>
                <div className="p-6 font-semibold text-muted-foreground border-r border-border/20">
                  Antes (Agencia Tradicional)
                </div>
                <div className="p-6 font-semibold text-primary border-r border-border/20 bg-primary/10 relative">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Ahora (Con Nuestra Agencia + IA)
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                </div>
                <div className="p-6 font-semibold text-foreground">Beneficio Clave</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-border/20">
                {/* Row 1 */}
                <div className="grid grid-cols-4">
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-center gap-3">
                      <Zap className="h-6 w-6 text-secondary" />
                      <span className="font-medium text-foreground">Producción de contenido creativo</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Muy costoso y tardado, semanas para cientos de piezas
                      </span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20 bg-primary/5 relative">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground font-medium">Listo en horas y sin costos extra</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                  </div>
                  <div className="p-6">
                    <span className="text-secondary font-medium">
                      Ahorro de dinero y tiempo, más volumen de contenido
                    </span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-4">
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-center gap-3">
                      <Globe className="h-6 w-6 text-secondary" />
                      <span className="font-medium text-foreground">Diseño de páginas web y embudos de venta</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">Costoso y lento, meses de espera</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20 bg-primary/5 relative">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Página lista en 48 horas con optimización automática
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                  </div>
                  <div className="p-6">
                    <span className="text-secondary font-medium">Lanzamiento rápido y ecosistema digital completo</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-4">
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-6 w-6 text-secondary" />
                      <span className="font-medium text-foreground">Gestión de campañas publicitarias</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Optimización manual, costos altos, resultados lentos
                      </span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20 bg-primary/5 relative">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Automatización 24/7, ajuste de presupuesto y audiencias
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                  </div>
                  <div className="p-6">
                    <span className="text-secondary font-medium">
                      Mejor retorno de inversión y campañas siempre optimizadas
                    </span>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-4">
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-center gap-3">
                      <Target className="h-6 w-6 text-secondary" />
                      <span className="font-medium text-foreground">Analítica y seguimiento de clientes</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Reportes manuales, tardados, sin insights accionables
                      </span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20 bg-primary/5 relative">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Datos en tiempo real, análisis de embudos y comportamiento
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                  </div>
                  <div className="p-6">
                    <span className="text-secondary font-medium">Decisiones basadas en datos reales</span>
                  </div>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-4">
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-center gap-3">
                      <Bot className="h-6 w-6 text-secondary" />
                      <span className="font-medium text-foreground">
                        Asistentes virtuales y automatización de ventas
                      </span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">Atención limitada, altos costos de personal</span>
                    </div>
                  </div>
                  <div className="p-6 border-r border-border/20 bg-primary/5 relative">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Asistentes IA 24/7 que atienden y cierran ventas
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10"></div>
                  </div>
                  <div className="p-6">
                    <span className="text-secondary font-medium">
                      Mayor eficiencia y escalabilidad sin costos extras
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-6">
            {[
              {
                icon: Zap,
                area: "Producción de contenido creativo",
                before: "Muy costoso y tardado, semanas para cientos de piezas",
                after: "Listo en horas y sin costos extra",
                benefit: "Ahorro de dinero y tiempo, más volumen de contenido",
              },
              {
                icon: Globe,
                area: "Diseño de páginas web y embudos de venta",
                before: "Costoso y lento, meses de espera",
                after: "Página lista en 48 horas con optimización automática",
                benefit: "Lanzamiento rápido y ecosistema digital completo",
              },
              {
                icon: TrendingUp,
                area: "Gestión de campañas publicitarias",
                before: "Optimización manual, costos altos, resultados lentos",
                after: "Automatización 24/7, ajuste de presupuesto y audiencias",
                benefit: "Mejor retorno de inversión y campañas siempre optimizadas",
              },
              {
                icon: Target,
                area: "Analítica y seguimiento de clientes",
                before: "Reportes manuales, tardados, sin insights accionables",
                after: "Datos en tiempo real, análisis de embudos y comportamiento",
                benefit: "Decisiones basadas en datos reales",
              },
              {
                icon: Bot,
                area: "Asistentes virtuales y automatización de ventas",
                before: "Atención limitada, altos costos de personal",
                after: "Asistentes IA 24/7 que atienden y cierran ventas",
                benefit: "Mayor eficiencia y escalabilidad sin costos extras",
              },
            ].map((item, index) => (
              <Card key={index} className="card-enhanced">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <item.icon className="h-6 w-6 text-secondary" />
                    <CardTitle className="text-lg">{item.area}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-red-600 mb-1">Antes (Agencia Tradicional)</p>
                        <p className="text-muted-foreground text-sm">{item.before}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-primary mb-1">Ahora (Con Nuestra Agencia + IA)</p>
                        <p className="text-foreground text-sm font-medium">{item.after}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                    <p className="font-medium text-secondary text-sm">{item.benefit}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA after comparison */}
          <div className="text-center mt-12">
            <Card className="card-enhanced max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">¿Listo para hacer el cambio?</h3>
                <p className="text-muted-foreground mb-6">
                  No sigas pagando más por menos resultados. Descubre cómo la IA puede transformar tu negocio.
                </p>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary">
                  Solicitar demostración gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section id="diferenciadores" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">¿Por qué IAmen AGENCY?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              No somos una agencia tradicional. Somos el futuro del marketing digital
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-secondary/20 p-2 rounded-lg backdrop-blur-sm">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    Solo trabajamos con productos ganadores
                  </h3>
                  <p className="text-muted-foreground">
                    Seleccionamos cuidadosamente las marcas con las que trabajamos para garantizar el éxito
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-secondary/20 p-2 rounded-lg backdrop-blur-sm">
                  <Bot className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">IA como motor principal</h3>
                  <p className="text-muted-foreground">
                    Usamos inteligencia artificial para automatizar y optimizar todos los procesos
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-secondary/20 p-2 rounded-lg backdrop-blur-sm">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Relaciones a largo plazo</h3>
                  <p className="text-muted-foreground">Basadas en resultados reales, no en promesas vacías</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-secondary/20 p-2 rounded-lg backdrop-blur-sm">
                  <Zap className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Transformación completa</h3>
                  <p className="text-muted-foreground">
                    No servicios aislados, sino una evolución integral de tu negocio
                  </p>
                </div>
              </div>
            </div>
            <div className="card-enhanced p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Nuestra Misión</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Ayudar a emprendedores y empresas a crecer más rápido con IA, reduciendo costos y aumentando resultados.
              </p>
              <h4 className="text-xl font-semibold mb-4 text-foreground">Nuestra Visión</h4>
              <p className="text-muted-foreground">
                Convertirnos en la agencia líder en Latinoamérica que transforma negocios a través de la innovación
                tecnológica aplicada al marketing digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/10 to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">¿Para quién trabajamos?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empresas y emprendedores que buscan resultados reales y crecimiento sostenible
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center card-enhanced">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4 glow-primary" />
                <CardTitle className="text-foreground">Emprendedores Digitales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Que venden productos físicos o digitales y necesitan escalar sus ventas online
                </p>
              </CardContent>
            </Card>
            <Card className="text-center card-enhanced">
              <CardHeader>
                <Globe className="h-12 w-12 text-primary mx-auto mb-4 glow-primary" />
                <CardTitle className="text-foreground">Empresas Tradicionales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Moda, restaurantes, inmobiliarias, clínicas, educación que quieren digitalizarse
                </p>
              </CardContent>
            </Card>
            <Card className="text-center card-enhanced">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4 glow-primary" />
                <CardTitle className="text-foreground">Empresas Medianas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Que ya invierten en marketing y necesitan escalar con mejores resultados
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-primary/80 text-white border-primary/50 backdrop-blur-sm">
              Testimonios reales
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Lo que dicen nuestros clientes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Escucha directamente de empresarios que han transformado sus negocios con nuestra ayuda
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative max-w-6xl mx-auto">
            <div className="testimonials-carousel overflow-hidden">
              <div
                className="testimonials-track flex transition-transform duration-500 ease-in-out"
                id="testimonials-track"
              >
                {/* Testimonio 1 */}
                <div className="testimonial-slide flex-shrink-0 w-full px-4">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div className="aspect-video rounded-2xl overflow-hidden card-enhanced group">
                      <video
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 text-foreground"
                        controls
                        poster="/professional-business-owner-testimonial-video.jpg"
                        preload="metadata"
                      >
                        <source src="/videos/testimonio-maria-rodriguez.mp4" type="video/mp4" />
                        <source src="https://www.youtube.com/embed/TESTIMONIO_1_ID" type="video/youtube" />
                        <span className="text-foreground bg-background/90 p-2 rounded">
                          Tu navegador no soporta el elemento de video.
                        </span>
                      </video>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src="/professional-woman-headshot.png"
                          alt="María Rodríguez"
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-foreground">María Rodríguez</h3>
                          <p className="text-muted-foreground">CEO, Boutique Fashion Colombia</p>
                        </div>
                      </div>
                      <blockquote className="text-lg text-muted-foreground italic">
                        "En 3 meses aumentamos nuestras ventas online un 300%. La automatización con IA nos permitió
                        llegar a más clientes sin aumentar nuestro equipo."
                      </blockquote>
                      <div className="flex items-center space-x-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">Resultados en 90 días</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonio 2 */}
                <div className="testimonial-slide flex-shrink-0 w-full px-4">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div className="aspect-video rounded-2xl overflow-hidden card-enhanced group">
                      <video
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 text-foreground"
                        controls
                        poster="/tech-entrepreneur-testimonial-video.jpg"
                        preload="metadata"
                      >
                        <source src="/videos/testimonio-carlos-mendez.mp4" type="video/mp4" />
                        <source src="https://www.youtube.com/embed/TESTIMONIO_2_ID" type="video/youtube" />
                        <span className="text-foreground bg-background/90 p-2 rounded">
                          Tu navegador no soporta el elemento de video.
                        </span>
                      </video>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src="/professional-man-tech-entrepreneur-headshot.jpg"
                          alt="Carlos Méndez"
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-foreground">Carlos Méndez</h3>
                          <p className="text-muted-foreground">Fundador, TechStart México</p>
                        </div>
                      </div>
                      <blockquote className="text-lg text-muted-foreground italic">
                        "Redujimos nuestros costos de marketing en un 60% mientras duplicamos nuestros leads. La IA
                        realmente cambió nuestro juego."
                      </blockquote>
                      <div className="flex items-center space-x-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">ROI 200% en 6 meses</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonio 3 */}
                <div className="testimonial-slide flex-shrink-0 w-full px-4">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div className="aspect-video rounded-2xl overflow-hidden card-enhanced group">
                      <video
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 text-foreground"
                        controls
                        poster="/restaurant-owner-testimonial-video.jpg"
                        preload="metadata"
                      >
                        <source src="/videos/testimonio-ana-garcia.mp4" type="video/mp4" />
                        <source src="https://www.youtube.com/embed/TESTIMONIO_3_ID" type="video/youtube" />
                        <span className="text-foreground bg-background/90 p-2 rounded">
                          Tu navegador no soporta el elemento de video.
                        </span>
                      </video>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src="/professional-woman-restaurant-owner-headshot.png"
                          alt="Ana García"
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-foreground">Ana García</h3>
                          <p className="text-muted-foreground">Propietaria, Restaurante Tradición</p>
                        </div>
                      </div>
                      <blockquote className="text-lg text-muted-foreground italic">
                        "Pasamos de ser un restaurante local a tener delivery en toda la ciudad. Nuestras reservas
                        aumentaron un 250% gracias a la automatización."
                      </blockquote>
                      <div className="flex items-center space-x-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">Expansión digital completa</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              id="prev-btn"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border border-border/20 rounded-full p-3 hover:bg-background/90 transition-all duration-300 glow-primary z-10"
              aria-label="Testimonio anterior"
            >
              <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              id="next-btn"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border border-border/20 rounded-full p-3 hover:bg-background/90 transition-all duration-300 glow-primary z-10"
              aria-label="Siguiente testimonio"
            >
              <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              <button
                className="carousel-dot w-3 h-3 rounded-full bg-primary transition-all duration-300"
                data-slide="0"
              ></button>
              <button
                className="carousel-dot w-3 h-3 rounded-full bg-muted-foreground/30 hover:bg-primary/50 transition-all duration-300"
                data-slide="1"
              ></button>
              <button
                className="carousel-dot w-3 h-3 rounded-full bg-muted-foreground/30 hover:bg-primary/50 transition-all duration-300"
                data-slide="2"
              ></button>
            </div>

            {/* Instructions for client */}
            <div className="mt-8 p-4 bg-muted/20 rounded-lg border border-primary/20 max-w-2xl mx-auto">
              <h4 className="font-semibold text-foreground mb-2">📹 Cómo actualizar los videos de testimonios:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>
                  • <strong>Videos locales:</strong> Reemplaza los archivos en /videos/ (testimonio-maria-rodriguez.mp4,
                  etc.)
                </li>
                <li>
                  • <strong>Videos de YouTube:</strong> Actualiza los IDs en las URLs de YouTube en el código
                </li>
                <li>
                  • <strong>Fotos de clientes:</strong> Reemplaza las imágenes de placeholder con fotos reales
                </li>
                <li>
                  • <strong>Información:</strong> Edita nombres, empresas y testimonios en el código fuente
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Carousel JavaScript */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            document.addEventListener('DOMContentLoaded', function() {
              const track = document.getElementById('testimonials-track');
              const prevBtn = document.getElementById('prev-btn');
              const nextBtn = document.getElementById('next-btn');
              const dots = document.querySelectorAll('.carousel-dot');
              let currentSlide = 0;
              const totalSlides = 3;

              function updateCarousel() {
                const translateX = -currentSlide * 100;
                track.style.transform = \`translateX(\${translateX}%)\`;
                
                // Update dots
                dots.forEach((dot, index) => {
                  if (index === currentSlide) {
                    dot.classList.remove('bg-muted-foreground/30');
                    dot.classList.add('bg-primary');
                  } else {
                    dot.classList.remove('bg-primary');
                    dot.classList.add('bg-muted-foreground/30');
                  }
                });
              }

              function nextSlide() {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateCarousel();
              }

              function prevSlide() {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                updateCarousel();
              }

              // Event listeners
              nextBtn.addEventListener('click', nextSlide);
              prevBtn.addEventListener('click', prevSlide);

              // Dot navigation
              dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                  currentSlide = index;
                  updateCarousel();
                });
              });

              // Auto-play (optional)
              setInterval(nextSlide, 8000);

              // Touch/swipe support for mobile
              let startX = 0;
              let endX = 0;

              track.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
              });

              track.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                const diff = startX - endX;
                
                if (Math.abs(diff) > 50) {
                  if (diff > 0) {
                    nextSlide();
                  } else {
                    prevSlide();
                  }
                }
              });
            });
          `,
          }}
        />
      </section>

      {/* CTA Section */}
      <section
        id="contacto"
        className="py-20 px-4 bg-gradient-to-r from-primary via-accent to-secondary relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">¿Listo para transformar tu negocio?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Únete a las empresas que ya están creciendo con inteligencia artificial. Solicita tu consulta gratuita y
            descubre cómo podemos ayudarte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 glow-primary">
              Consulta gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/70 text-white hover:bg-black/30 bg-black/40 backdrop-blur-sm"
            >
              WhatsApp: +57 300 123 4567
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-foreground/95 text-background backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src="/iamen-logo-new.png" alt="IAmen AGENCY Logo" className="h-8 w-auto object-contain" />
                <span className="text-xl font-bold">IAmen AGENCY</span>
              </div>
              <p className="text-background/70 mb-4">
                Revolucionando el marketing digital en Colombia y Latinoamérica con inteligencia artificial.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-background/70">
                <li>Contenido con IA</li>
                <li>Sitios web y funnels</li>
                <li>Publicidad automatizada</li>
                <li>Gestión de comunidades</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-background/70">
                <li>Sobre nosotros</li>
                <li>Casos de éxito</li>
                <li>Blog</li>
                <li>Contacto</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-background/70">
                <li>Colombia, Latinoamérica</li>
                <li>+57 300 123 4567</li>
                <li>hola@iamenagency.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>&copy; 2024 IAmen AGENCY. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
