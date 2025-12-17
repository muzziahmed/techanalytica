import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle2, ThumbsUp, ThumbsDown, ExternalLink, Share2, Heart } from "lucide-react"
import Link from "next/link"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    // Mock product data
    const product = {
        id: params.id,
        name: "Salesforce",
        category: "CRM",
        rating: 4.5,
        reviews: 12543,
        logo: "S",
        description: "World's #1 CRM platform for sales, service, and marketing teams",
        longDescription: "Salesforce is a comprehensive customer relationship management (CRM) platform that helps businesses of all sizes manage their customer interactions, sales processes, and marketing campaigns. With powerful automation, AI-driven insights, and seamless integrations, Salesforce empowers teams to work smarter and close deals faster.",
        price: "Starting at $25/user/month",
        verified: true,
        pricingModel: "Subscription",
        website: "https://www.salesforce.com",
        features: [
            "Contact & Account Management",
            "Sales Pipeline Tracking",
            "Marketing Automation",
            "Customer Service Tools",
            "Analytics & Reporting",
            "Mobile App",
            "Third-party Integrations",
            "AI-Powered Insights",
        ],
        pros: [
            "Highly customizable platform",
            "Extensive integration ecosystem",
            "Powerful automation capabilities",
            "Excellent mobile app",
            "Strong community support",
        ],
        cons: [
            "Steep learning curve for beginners",
            "Can be expensive for small businesses",
            "Complex setup process",
        ],
    }

    const reviews = [
        {
            id: 1,
            author: "John Smith",
            role: "Sales Manager",
            company: "Tech Corp",
            rating: 5,
            date: "2024-01-15",
            title: "Best CRM for Enterprise Teams",
            content: "Salesforce has transformed how our sales team operates. The automation features save us hours every week, and the reporting capabilities give us insights we never had before.",
            pros: "Powerful features, great integrations, excellent support",
            cons: "Expensive, steep learning curve",
            helpful: 45,
            verified: true,
        },
        {
            id: 2,
            author: "Sarah Johnson",
            role: "Marketing Director",
            company: "Growth Inc",
            rating: 4,
            date: "2024-01-10",
            title: "Solid Platform with Room for Improvement",
            content: "Overall a great CRM solution. The marketing automation features are robust, though it took our team a few months to fully get up to speed.",
            pros: "Comprehensive features, reliable platform",
            cons: "Complex interface, requires training",
            helpful: 32,
            verified: true,
        },
        {
            id: 3,
            author: "Mike Davis",
            role: "CEO",
            company: "StartupXYZ",
            rating: 3,
            date: "2023-12-20",
            title: "Good but Pricey for Startups",
            content: "Salesforce is powerful but might be overkill for smaller teams. The pricing adds up quickly when you need multiple licenses.",
            pros: "Feature-rich, scalable",
            cons: "Expensive, complex for small teams",
            helpful: 28,
            verified: false,
        },
    ]

    const pricingPlans = [
        {
            name: "Starter",
            price: "$25",
            period: "per user/month",
            features: ["Contact Management", "Opportunity Tracking", "Email Integration", "Mobile App"],
        },
        {
            name: "Professional",
            price: "$75",
            period: "per user/month",
            features: ["Everything in Starter", "Workflow Automation", "Custom Reports", "API Access"],
            popular: true,
        },
        {
            name: "Enterprise",
            price: "$150",
            period: "per user/month",
            features: ["Everything in Professional", "Advanced Analytics", "24/7 Support", "Unlimited Customization"],
        },
    ]

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />

            <main className="flex-1">
                {/* Product Header - Premium Dark Style */}
                <section className="relative overflow-hidden bg-slate-950 py-16 lg:py-24 text-white">
                    {/* Background Glows */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                        <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px]" />
                    </div>

                    <div className="container relative z-10 mx-auto px-4">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            {/* Logo */}
                            <div className="flex h-32 w-32 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 text-5xl font-bold shadow-2xl shadow-blue-900/50">
                                {product.logo}
                            </div>

                            {/* Info */}
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">{product.name}</h1>
                                    {product.verified && (
                                        <Badge variant="success" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30">
                                            <CheckCircle2 className="mr-1 h-4 w-4" />
                                            Verified
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 text-blue-300 font-medium">
                                    {product.category}
                                </div>
                                <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">{product.description}</p>

                                <div className="flex flex-wrap items-center gap-6 pt-2">
                                    <div className="flex items-center bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">
                                        <Star className="h-5 w-5 fill-amber-400 text-amber-400 mr-2" />
                                        <span className="text-xl font-bold mr-2 text-white">{product.rating}</span>
                                        <span className="text-slate-400 text-sm">
                                            ({product.reviews.toLocaleString()} reviews)
                                        </span>
                                    </div>
                                    <Badge variant="outline" className="text-sm border-slate-700 text-slate-300 bg-slate-800/50">
                                        {product.pricingModel}
                                    </Badge>
                                </div>

                                <div className="flex flex-wrap gap-3 pt-6">
                                    <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white border-0 shadow-lg shadow-blue-900/20" asChild>
                                        <Link href={product.website} target="_blank">
                                            <ExternalLink className="mr-2 h-5 w-5" />
                                            Visit Website
                                        </Link>
                                    </Button>
                                    <Button size="lg" variant="outline" className="border-slate-700 bg-slate-800/50 text-white hover:bg-slate-800 hover:text-white">
                                        <Heart className="mr-2 h-5 w-5" />
                                        Save
                                    </Button>
                                    <Button size="lg" variant="outline" className="border-slate-700 bg-slate-800/50 text-white hover:bg-slate-800 hover:text-white">
                                        <Share2 className="mr-2 h-5 w-5" />
                                        Share
                                    </Button>
                                </div>
                            </div>

                            {/* Pricing Card (Floating) */}
                            <Card className="md:w-80 border-0 shadow-2xl bg-white/95 backdrop-blur-md md:-mt-10 lg:-mt-20 z-20">
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-slate-900">Pricing</CardTitle>
                                    <CardDescription>Choose the plan that fits your needs</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold mb-6 text-slate-900">{product.price}</div>
                                    <Button className="w-full mb-3 bg-slate-900 hover:bg-slate-800" size="lg">
                                        Get Started
                                    </Button>
                                    <Button className="w-full" variant="outline">
                                        Request Demo
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Content Tabs */}
                <section className="py-12 lg:py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* Overview */}
                                <Card className="border-slate-200 shadow-sm">
                                    <CardHeader>
                                        <CardTitle className="text-xl">Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-slate-600 leading-relaxed text-lg">
                                            {product.longDescription}
                                        </p>
                                    </CardContent>
                                </Card>

                                {/* Features */}
                                <Card className="border-slate-200 shadow-sm">
                                    <CardHeader>
                                        <CardTitle className="text-xl">Key Features</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {product.features.map((feature, index) => (
                                                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                                                    <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                                                    <span className="font-medium text-slate-700">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Pros & Cons */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Card className="border-slate-200 shadow-sm">
                                        <CardHeader>
                                            <CardTitle className="flex items-center text-emerald-600 text-lg">
                                                <ThumbsUp className="mr-2 h-5 w-5" />
                                                Pros
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="space-y-3">
                                                {product.pros.map((pro, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                        <span className="text-slate-600">{pro}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </CardContent>
                                    </Card>

                                    <Card className="border-slate-200 shadow-sm">
                                        <CardHeader>
                                            <CardTitle className="flex items-center text-rose-600 text-lg">
                                                <ThumbsDown className="mr-2 h-5 w-5" />
                                                Cons
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="space-y-3">
                                                {product.cons.map((con, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <span className="text-rose-500 flex-shrink-0 mt-0.5 font-bold">✕</span>
                                                        <span className="text-slate-600">{con}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Reviews */}
                                <Card className="border-slate-200 shadow-sm">
                                    <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-xl">User Reviews ({reviews.length})</CardTitle>
                                            <Button>Write a Review</Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-8 pt-8">
                                        {reviews.map((review) => (
                                            <div key={review.id} className="border-b border-slate-100 last:border-0 pb-8 last:pb-0">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="font-bold text-slate-900">{review.author}</span>
                                                            {review.verified && (
                                                                <Badge variant="success" className="text-[10px] h-5 px-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-0">
                                                                    Verified
                                                                </Badge>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-slate-500">
                                                            {review.role} at {review.company}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center bg-slate-50 px-2 py-1 rounded-md">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`h-4 w-4 ${i < review.rating
                                                                    ? "fill-amber-400 text-amber-400"
                                                                    : "text-slate-200"
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>

                                                <h4 className="font-bold text-lg mb-2 text-slate-800">{review.title}</h4>
                                                <p className="text-slate-600 mb-4 leading-relaxed">{review.content}</p>

                                                <div className="space-y-2 mb-4 text-sm bg-slate-50 p-4 rounded-lg">
                                                    <p>
                                                        <span className="font-semibold text-emerald-600 mr-2">Pros:</span>
                                                        <span className="text-slate-700">{review.pros}</span>
                                                    </p>
                                                    <p>
                                                        <span className="font-semibold text-rose-600 mr-2">Cons:</span>
                                                        <span className="text-slate-700">{review.cons}</span>
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-4 text-sm text-slate-400 font-medium">
                                                    <span>{review.date}</span>
                                                    <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                                                        <ThumbsUp className="h-4 w-4" />
                                                        Helpful ({review.helpful})
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                        <Button variant="outline" className="w-full border-dashed border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-900">
                                            Load More Reviews
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Pricing Plans */}
                                <Card className="border-slate-200 shadow-sm sticky top-24">
                                    <CardHeader>
                                        <CardTitle className="text-lg">Pricing Plans</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {pricingPlans.map((plan, index) => (
                                            <div
                                                key={index}
                                                className={`p-4 rounded-xl border-2 transition-all ${plan.popular ? "border-blue-600 bg-blue-50/50" : "border-slate-100 hover:border-slate-300"
                                                    }`}
                                            >
                                                {plan.popular && (
                                                    <Badge className="mb-2 bg-blue-600 hover:bg-blue-700">Most Popular</Badge>
                                                )}
                                                <h4 className="font-bold text-lg mb-1 text-slate-900">{plan.name}</h4>
                                                <div className="text-2xl font-bold mb-2 text-slate-900">
                                                    {plan.price}
                                                    <span className="text-sm font-normal text-slate-500">
                                                        /{plan.period}
                                                    </span>
                                                </div>
                                                <ul className="space-y-2 mt-3 pt-3 border-t border-slate-200/50">
                                                    {plan.features.map((feature, i) => (
                                                        <li key={i} className="text-sm flex items-start gap-2 text-slate-600">
                                                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>

                                {/* Similar Products */}
                                <Card className="border-slate-200 shadow-sm">
                                    <CardHeader>
                                        <CardTitle className="text-lg">Similar Products</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {["HubSpot CRM", "Zoho CRM", "Pipedrive"].map((name, index) => (
                                            <Link
                                                key={index}
                                                href={`/product/${index + 2}`}
                                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group"
                                            >
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                                                    {name[0]}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{name}</div>
                                                    <div className="flex items-center text-sm text-slate-500">
                                                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 mr-1" />
                                                        <span className="font-medium text-slate-700">4.{index + 3}</span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
