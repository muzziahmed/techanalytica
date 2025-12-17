import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Star, Search, Filter, CheckCircle2, ArrowUpDown } from "lucide-react"
import Link from "next/link"

export default function ProductsPage() {
    const products = [
        {
            id: 1,
            name: "Salesforce",
            category: "CRM",
            rating: 4.5,
            reviews: 12543,
            logo: "S",
            description: "World's #1 CRM platform for sales, service, and marketing teams",
            price: "Starting at $25/user/month",
            verified: true,
            pricingModel: "Subscription",
        },
        {
            id: 2,
            name: "HubSpot",
            category: "Marketing Automation",
            rating: 4.7,
            reviews: 8932,
            logo: "H",
            description: "All-in-one inbound marketing, sales, and service platform",
            price: "Free - $3,200/month",
            verified: true,
            pricingModel: "Freemium",
        },
        {
            id: 3,
            name: "Asana",
            category: "Project Management",
            rating: 4.6,
            reviews: 6721,
            logo: "A",
            description: "Work management platform for teams to stay focused on goals",
            price: "Free - $24.99/user/month",
            verified: true,
            pricingModel: "Freemium",
        },
        {
            id: 4,
            name: "Slack",
            category: "Communication",
            rating: 4.8,
            reviews: 15234,
            logo: "S",
            description: "Team collaboration and messaging platform for modern teams",
            price: "Free - $12.50/user/month",
            verified: true,
            pricingModel: "Freemium",
        },
        {
            id: 5,
            name: "Monday.com",
            category: "Project Management",
            rating: 4.6,
            reviews: 5432,
            logo: "M",
            description: "Work operating system for teams to run projects and workflows",
            price: "$8 - $16/user/month",
            verified: true,
            pricingModel: "Subscription",
        },
        {
            id: 6,
            name: "Zoom",
            category: "Video Conferencing",
            rating: 4.5,
            reviews: 9876,
            logo: "Z",
            description: "Video communications platform for meetings and webinars",
            price: "Free - $19.99/month",
            verified: true,
            pricingModel: "Freemium",
        },
        {
            id: 7,
            name: "Mailchimp",
            category: "Email Marketing",
            rating: 4.3,
            reviews: 7654,
            logo: "M",
            description: "Marketing automation platform for email campaigns",
            price: "Free - $350/month",
            verified: true,
            pricingModel: "Freemium",
        },
        {
            id: 8,
            name: "Trello",
            category: "Project Management",
            rating: 4.4,
            reviews: 8765,
            logo: "T",
            description: "Visual collaboration tool for organizing work and projects",
            price: "Free - $17.50/user/month",
            verified: true,
            pricingModel: "Freemium",
        },
    ]

    const categories = [
        "All Categories",
        "CRM",
        "Project Management",
        "Marketing Automation",
        "Communication",
        "Accounting",
        "HR Management",
        "E-commerce",
    ]

    const pricingModels = ["All Pricing", "Free", "Freemium", "Subscription", "One-Time"]

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />

            <main className="flex-1">
                {/* Page Header - Dark Premium Style */}
                <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
                    {/* Background Glows */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px]" />
                    </div>

                    <div className="container relative z-10 mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Browse Software</h1>
                        <p className="text-lg text-slate-300 max-w-2xl">
                            Explore 10,000+ software products with verified reviews, expert comparisons, and data-driven insights.
                        </p>
                    </div>
                </section>

                {/* Filters and Products */}
                <section className="py-12">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-4 gap-8">
                            {/* Sidebar Filters */}
                            <aside className="lg:col-span-1">
                                <div className="sticky top-24 space-y-6">
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                        {/* Search */}
                                        <div className="mb-6">
                                            <h3 className="font-semibold mb-3 flex items-center text-slate-900">
                                                <Search className="mr-2 h-4 w-4 text-slate-500" />
                                                Search
                                            </h3>
                                            <Input type="search" placeholder="Search products..." className="bg-slate-50" />
                                        </div>

                                        {/* Categories */}
                                        <div className="mb-6">
                                            <h3 className="font-semibold mb-3 flex items-center text-slate-900">
                                                <Filter className="mr-2 h-4 w-4 text-slate-500" />
                                                Categories
                                            </h3>
                                            <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                                {categories.map((category) => (
                                                    <label key={category} className="flex items-center space-x-2 cursor-pointer group">
                                                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                                                        <span className="text-sm text-slate-600 group-hover:text-slate-900">{category}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Pricing Model */}
                                        <div className="mb-6">
                                            <h3 className="font-semibold mb-3 text-slate-900">Pricing Model</h3>
                                            <div className="space-y-2">
                                                {pricingModels.map((model) => (
                                                    <label key={model} className="flex items-center space-x-2 cursor-pointer group">
                                                        <input type="radio" name="pricing" className="border-gray-300 text-blue-600 focus:ring-blue-600" />
                                                        <span className="text-sm text-slate-600 group-hover:text-slate-900">{model}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Rating */}
                                        <div className="mb-6">
                                            <h3 className="font-semibold mb-3 text-slate-900">Minimum Rating</h3>
                                            <div className="space-y-2">
                                                {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                                                    <label key={rating} className="flex items-center space-x-2 cursor-pointer group">
                                                        <input type="radio" name="rating" className="border-gray-300 text-blue-600 focus:ring-blue-600" />
                                                        <span className="text-sm flex items-center text-slate-600 group-hover:text-slate-900">
                                                            <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-2" />
                                                            {rating}+ stars
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Verified Only */}
                                        <div>
                                            <label className="flex items-center space-x-2 cursor-pointer group">
                                                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                                                <span className="text-sm font-medium text-slate-900">Verified products only</span>
                                            </label>
                                        </div>

                                        <Button className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white">Apply Filters</Button>
                                    </div>
                                </div>
                            </aside>

                            {/* Products Grid */}
                            <div className="lg:col-span-3">
                                {/* Sort and View Options */}
                                <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                    <p className="text-sm text-slate-600">
                                        Showing <span className="font-bold text-slate-900">{products.length}</span> results
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                                            <ArrowUpDown className="mr-2 h-4 w-4" />
                                            Sort by: <span className="font-semibold ml-1">Most Popular</span>
                                        </Button>
                                    </div>
                                </div>

                                {/* Products List */}
                                <div className="space-y-4">
                                    {products.map((product) => (
                                        <Link key={product.id} href={`/product/${product.id}`} className="block group">
                                            <Card className="overflow-hidden border-slate-200 hover:border-blue-400/50 transition-all hover:shadow-lg hover:shadow-blue-900/5 group-hover:-translate-y-1">
                                                <CardContent className="p-6">
                                                    <div className="flex flex-col md:flex-row gap-6">
                                                        {/* Logo */}
                                                        <div className="flex-shrink-0">
                                                            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-3xl font-bold shadow-md group-hover:scale-105 transition-transform">
                                                                {product.logo}
                                                            </div>
                                                        </div>

                                                        {/* Content */}
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-start justify-between mb-2">
                                                                <div>
                                                                    <div className="flex items-center gap-2 mb-1">
                                                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                                            {product.name}
                                                                        </h3>
                                                                        {product.verified && (
                                                                            <Badge variant="success" className="bg-emerald-500/10 text-emerald-600 border-emerald-200 hover:bg-emerald-500/20">
                                                                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                                                                Verified
                                                                            </Badge>
                                                                        )}
                                                                    </div>
                                                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide text-xs">{product.category}</p>
                                                                </div>
                                                            </div>

                                                            <p className="text-slate-600 mb-4 line-clamp-2 leading-relaxed">
                                                                {product.description}
                                                            </p>

                                                            <div className="flex flex-wrap items-center gap-4">
                                                                <div className="flex items-center bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                                                                    <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1.5" />
                                                                    <span className="font-bold text-slate-900 mr-1">{product.rating}</span>
                                                                    <span className="text-sm text-slate-500">
                                                                        ({product.reviews.toLocaleString()} reviews)
                                                                    </span>
                                                                </div>
                                                                <Badge variant="outline" className="bg-slate-50 border-slate-100 text-slate-600">{product.pricingModel}</Badge>
                                                                <span className="text-sm font-semibold text-slate-900">
                                                                    {product.price}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Actions */}
                                                        <div className="flex flex-col gap-3 md:w-40 justify-center">
                                                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20">
                                                                View Details
                                                            </Button>
                                                            <Button variant="outline" className="w-full border-slate-200 hover:bg-slate-50 text-slate-700">
                                                                Compare
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </Link>
                                    ))}
                                </div>

                                {/* Pagination */}
                                <div className="flex items-center justify-center gap-2 mt-12">
                                    <Button variant="outline" size="sm" disabled className="text-slate-400">
                                        Previous
                                    </Button>
                                    <Button variant="default" size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                                        1
                                    </Button>
                                    <Button variant="outline" size="sm" className="text-slate-600 hover:bg-slate-50">
                                        2
                                    </Button>
                                    <Button variant="outline" size="sm" className="text-slate-600 hover:bg-slate-50">
                                        3
                                    </Button>
                                    <Button variant="outline" size="sm" className="text-slate-600 hover:bg-slate-50">
                                        Next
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
