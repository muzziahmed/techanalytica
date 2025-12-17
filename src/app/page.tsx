import Link from "next/link"
import { Search, TrendingUp, Star, Users, Shield, Zap, ArrowRight, CheckCircle2, Building2, BarChart3, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"

export default function HomePage() {
  const categories = [
    { name: "CRM Software", icon: Users, count: 245, slug: "crm", color: "bg-blue-500", size: "col-span-1 md:col-span-2 row-span-2" },
    { name: "Project Management", icon: BarChart3, count: 189, slug: "project-management", color: "bg-purple-500", size: "col-span-1 md:col-span-1 row-span-1" },
    { name: "Marketing", icon: TrendingUp, count: 156, slug: "marketing", color: "bg-pink-500", size: "col-span-1 md:col-span-1 row-span-1" },
    { name: "Accounting", icon: Building2, count: 134, slug: "accounting", color: "bg-orange-500", size: "col-span-1 md:col-span-1 row-span-2" },
    { name: "HR Management", icon: Users, count: 112, slug: "hr", color: "bg-teal-500", size: "col-span-1 md:col-span-2 row-span-1" },
    { name: "E-commerce", icon: Globe, count: 98, slug: "ecommerce", color: "bg-indigo-500", size: "col-span-1 md:col-span-1 row-span-1" },
  ]

  const featuredProducts = [
    {
      id: 1,
      name: "Salesforce",
      category: "CRM",
      rating: 4.5,
      reviews: 12543,
      logo: "S",
      description: "World's #1 CRM platform for sales, service, and marketing",
      price: "Starting at $25/user/month",
      verified: true,
      color: "from-blue-600 to-blue-400"
    },
    {
      id: 2,
      name: "HubSpot",
      category: "Marketing",
      rating: 4.7,
      reviews: 8932,
      logo: "H",
      description: "All-in-one inbound marketing, sales, and service platform",
      price: "Free - $3,200/month",
      verified: true,
      color: "from-orange-600 to-orange-400"
    },
    {
      id: 3,
      name: "Asana",
      category: "Project Management",
      rating: 4.6,
      reviews: 6721,
      logo: "A",
      description: "Work management platform for teams to stay focused",
      price: "Free - $24.99/user/month",
      verified: true,
      color: "from-pink-600 to-red-400"
    },
    {
      id: 4,
      name: "Slack",
      category: "Communication",
      rating: 4.8,
      reviews: 15234,
      logo: "S",
      description: "Team collaboration and messaging platform",
      price: "Free - $12.50/user/month",
      verified: true,
      color: "from-purple-600 to-indigo-400"
    },
  ]

  const companies = [
    "Google", "Microsoft", "Amazon", "Spotify", "Netflix", "Adobe", "Salesforce", "Slack", "Zoom", "Atlassian"
  ]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />

      <main className="flex-1">
        {/* Dynamic Dark Hero Section */}
        <section className="relative overflow-hidden bg-slate-950 py-32 lg:py-48 mb-12">
          {/* Animated Background Blobs */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[40%] bg-blue-500/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] bg-pink-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />
          </div>

          <div className="container relative z-10 mx-auto px-4 text-center">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 py-1 px-3 text-sm text-white backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
              <span className="font-medium">The #1 Software Marketplace</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl">
              Find Software That <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Powers Your Growth
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Join 2M+ businesses discovering the perfect tools. verified reviews, expert comparisons, and data-driven insights.
            </p>

            {/* Premium Search Bar */}
            <div className="max-w-2xl mx-auto relative mb-16 group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-pink-600 opacity-75 blur transition duration-1000 group-hover:opacity-100 group-hover:duration-200" />
              <div className="relative flex items-center bg-slate-900 rounded-2xl p-2 shadow-2xl">
                <Search className="h-6 w-6 text-slate-400 ml-4" />
                <input
                  type="text"
                  placeholder="What software are you looking for?"
                  className="w-full bg-transparent border-none text-white text-lg placeholder:text-slate-500 focus:ring-0 px-4 py-3"
                />
                <Button size="lg" className="rounded-xl px-8 bg-white text-slate-900 hover:bg-slate-100 font-semibold">
                  Search
                </Button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
              {[
                { label: "Software Listed", value: "10k+" },
                { label: "User Reviews", value: "500k+" },
                { label: "Active Buyers", value: "2M+" },
                { label: "Categories", value: "300+" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infinite Logo Scroll (Trusted By) */}
        <section className="border-b bg-white py-10 overflow-hidden">
          <div className="container mx-auto px-4 mb-6 text-center">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Trusted by modern teams at</p>
          </div>
          <div className="relative flex overflow-x-hidden group">
            <div className="animate-infinite-scroll flex space-x-16 whitespace-nowrap">
              {[...companies, ...companies].map((company, index) => (
                <div key={index} className="text-2xl font-bold text-slate-300 hover:text-slate-600 transition-colors cursor-default">
                  {company}
                </div>
              ))}
            </div>
            {/* Duplicate for smooth loop - realized I can map twice in one container or use two containers. 
                 Simple CSS animation usually requires duplicating content inside the moving container. 
                 The map above duplicates the array. */}
          </div>
        </section>

        {/* Bento Grid Categories */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Explore by Category</h2>
                <p className="text-lg text-slate-500">Curated collections just for you</p>
              </div>
              <Button variant="outline" className="hidden md:flex">View All Categories</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[180px]">
              {categories.map((cat, i) => (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className={`group relative overflow-hidden rounded-3xl p-6 transition-all hover:scale-[1.02] hover:shadow-xl ${cat.size} bg-white border border-slate-200 shadow-sm`}>
                  <div className={`absolute top-0 right-0 p-32 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 ${cat.color}`} />
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className={`inline-flex p-3 rounded-2xl ${cat.color} bg-opacity-10 text-slate-900 mb-4`}>
                        <cat.icon className={`h-6 w-6 ${cat.color.replace('bg-', 'text-')}`} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-500">{cat.count} Products</span>
                      <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products with Glassmorphism */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge variant="secondary" className="mb-4">Weekly Top Picks</Badge>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Software</h2>
              <p className="text-lg text-slate-500">The most popular tools trending this week</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300 -z-10 blur-xl ${product.color}" />

                  <Card className="h-full border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 rounded-3xl overflow-hidden bg-white">
                    <div className={`h-24 bg-gradient-to-r ${product.color} opacity-10`} />
                    <CardHeader className="-mt-12 relative z-10">
                      <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                        {product.logo}
                      </div>
                      <div className="text-center">
                        <CardTitle className="text-xl font-bold mb-1">{product.name}</CardTitle>
                        <CardDescription className="text-slate-500 font-medium">{product.category}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="text-center pb-8">
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="flex items-center bg-orange-50 px-2 py-1 rounded-lg">
                          <Star className="h-4 w-4 fill-orange-400 text-orange-400 mr-1" />
                          <span className="font-bold text-orange-700">{product.rating}</span>
                        </div>
                        <span className="text-sm text-slate-400">({product.reviews.toLocaleString()})</span>
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-2 mb-6 px-4">
                        {product.description}
                      </p>
                      <Button variant="outline" className="rounded-full w-full hover:bg-slate-900 hover:text-white transition-colors">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA with Modern Gradient */}
        <section className="py-24 px-4">
          <div className="container mx-auto">
            <div className="relative rounded-[3rem] overflow-hidden bg-slate-900">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />

              <div className="relative z-10 px-8 py-20 text-center max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Ready to upgrade your workflow?
                </h2>
                <p className="text-xl text-slate-300 mb-10">
                  Join millions of businesses making smarter software decisions today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="rounded-full h-14 px-8 text-lg bg-white text-slate-900 hover:bg-slate-100">
                    Browser All Software
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 bg-transparent">
                    Write a Review
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
