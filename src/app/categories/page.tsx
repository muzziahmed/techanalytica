import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CategoriesPage() {
    const categories = [
        { name: "CRM Software", icon: "👥", count: 245, slug: "crm", description: "Customer relationship management tools" },
        { name: "Project Management", icon: "📊", count: 189, slug: "project-management", description: "Plan, track, and collaborate on projects" },
        { name: "Marketing Automation", icon: "📧", count: 156, slug: "marketing", description: "Automate your marketing campaigns" },
        { name: "Accounting & Finance", icon: "💰", count: 134, slug: "accounting", description: "Financial management and bookkeeping" },
        { name: "HR Management", icon: "👔", count: 112, slug: "hr", description: "Human resources and payroll solutions" },
        { name: "E-commerce", icon: "🛒", count: 98, slug: "ecommerce", description: "Online store and shopping cart platforms" },
        { name: "Analytics & BI", icon: "📈", count: 87, slug: "analytics", description: "Business intelligence and data analytics" },
        { name: "Communication", icon: "💬", count: 76, slug: "communication", description: "Team chat and collaboration tools" },
        { name: "Video Conferencing", icon: "📹", count: 65, slug: "video", description: "Virtual meetings and webinars" },
        { name: "Email Marketing", icon: "✉️", count: 54, slug: "email-marketing", description: "Email campaigns and newsletters" },
        { name: "Customer Support", icon: "🎧", count: 43, slug: "support", description: "Help desk and ticketing systems" },
        { name: "Sales Enablement", icon: "💼", count: 39, slug: "sales", description: "Sales tools and automation" },
        { name: "Social Media", icon: "📱", count: 32, slug: "social-media", description: "Social media management platforms" },
        { name: "Content Management", icon: "📝", count: 28, slug: "cms", description: "Website and content management systems" },
        { name: "Design & Creative", icon: "🎨", count: 25, slug: "design", description: "Graphic design and creative tools" },
        { name: "Development Tools", icon: "⚙️", count: 21, slug: "development", description: "Developer tools and platforms" },
    ]

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />

            <main className="flex-1">
                {/* Page Header - Dark Premium Style */}
                <section className="relative overflow-hidden bg-slate-950 py-24 text-center text-white">
                    {/* Background Glows */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
                    </div>

                    <div className="container relative z-10 mx-auto px-4">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Browse by Category</h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                            Discover the perfect tools for your business. Carefully organized by function and industry.
                        </p>
                    </div>
                </section>

                {/* Categories Grid */}
                <section className="py-20 -mt-10 relative z-20">
                    <div className="container mx-auto px-4">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {categories.map((category) => (
                                <Link
                                    key={category.slug}
                                    href={`/category/${category.slug}`}
                                    className="group"
                                >
                                    <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ArrowRight className="h-5 w-5 text-blue-600" />
                                        </div>

                                        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-4xl shadow-inner group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                                            {category.icon}
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {category.name}
                                        </h3>

                                        <p className="text-slate-500 mb-4 text-sm line-clamp-2 leading-relaxed">
                                            {category.description}
                                        </p>

                                        <div className="flex items-center text-sm font-semibold text-slate-400 group-hover:text-blue-700 transition-colors">
                                            {category.count} products
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
