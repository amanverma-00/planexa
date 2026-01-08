import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Layout,
  Calendar,
  BarChart,
  ArrowRight,
  Zap,
  Users,
  Shield,
  Rocket,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

const faqs = [
  {
    question: "What is Planexa?",
    answer:
      "Planexa is a powerful project management tool designed to help teams organize, track, and manage their work efficiently. It combines intuitive design with robust features to streamline your workflow and boost productivity.",
  },
  {
    question: "How does Planexa compare to other project management tools?",
    answer:
      "Planexa offers a unique combination of intuitive design, powerful features, and flexibility. Unlike other tools, we focus on providing a seamless experience for both agile and traditional project management methodologies, making it versatile for various team structures and project types.",
  },
  {
    question: "Is Planexa suitable for small teams?",
    answer:
      "Absolutely! Planexa is designed to be scalable and flexible. It works great for small teams and can easily grow with your organization as it expands. Our user-friendly interface ensures that teams of any size can quickly adapt and start benefiting from Planexa's features.",
  },
  {
    question: "What key features does Planexa offer?",
    answer:
      "Planexa provides a range of powerful features including intuitive Kanban boards for visualizing workflow, robust sprint planning tools for agile teams, comprehensive reporting for data-driven decisions, customizable workflows, time tracking, and team collaboration tools. These features work seamlessly together to enhance your project management experience.",
  },
  {
    question: "Can Planexa handle multiple projects simultaneously?",
    answer:
      "Yes, Planexa is built to manage multiple projects concurrently. You can easily switch between projects, and get a bird's-eye view of all your ongoing work. This makes Planexa ideal for organizations juggling multiple projects or clients.",
  },
  {
    question: "Is there a learning curve for new users?",
    answer:
      "While Planexa is packed with features, we've designed it with user-friendliness in mind. New users can quickly get up to speed thanks to our intuitive interface, helpful onboarding process, and comprehensive documentation.",
  },
];

const features = [
  {
    title: "Intuitive Kanban Boards",
    description:
      "Visualize your workflow in real-time with drag-and-drop simplicity. Organize tasks by status and track progress instantly.",
    icon: Layout,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Smart Sprint Planning",
    description:
      "Plan sprints with precision. Set goals, allocate resources, and track velocity to ensure on-time delivery.",
    icon: Rocket,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Real-Time Collaboration",
    description:
      "Keep your team in sync with live updates, comments, and notifications. Work together seamlessly from anywhere.",
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Advanced Analytics",
    description:
      "Gain deep insights into team performance with detailed reports, burndown charts, and productivity metrics.",
    icon: TrendingUp,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Enterprise Security",
    description:
      "Your data is protected with industry-leading security, encryption, and compliance standards.",
    icon: Shield,
    color: "from-red-500 to-rose-500",
  },
  {
    title: "Lightning Fast",
    description:
      "Built for speed with optimized performance. Experience zero lag and instant synchronization.",
    icon: Zap,
    color: "from-indigo-500 to-blue-500",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    content:
      "Planexa transformed how our team manages projects. The intuitive interface and powerful features have made us 40% more productive.",
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "CEO at StartupHub",
    content:
      "We tried multiple tools before Planexa. The difference is night and day. Our team loves it, and our clients notice the improvement.",
    avatar: "MC",
  },
  {
    name: "Emma Rodriguez",
    role: "Team Lead at Design Studio",
    content:
      "The collaboration features are exceptional. Real-time updates keep everyone on the same page without endless meetings.",
    avatar: "ER",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-r from-blue-500/10 to-purple-500/10 blur-3xl rounded-full"></div>
        </div>
        
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-linear-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/50">
          <p className="text-sm font-semibold text-blue-300">✨ Welcome to the Future of Project Management</p>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold pb-6 bg-linear-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
          Master Your Projects,<br />
          <span className="text-4xl sm:text-5xl lg:text-6xl">Elevate Your Team</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-300 mb-4 max-w-3xl mx-auto">
          Experience the most intuitive project management platform designed for modern teams. 
          Plan smarter, collaborate faster, and deliver excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <div className="flex items-center gap-2 text-gray-400">
            <CheckCircle2 size={18} className="text-green-500" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <CheckCircle2 size={18} className="text-green-500" />
            <span>Free forever plan available</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <CheckCircle2 size={18} className="text-green-500" />
            <span>Setup in minutes</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/onboarding">
            <Button size="lg" className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
              Get Started Free <ChevronRight size={18} className="ml-2" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline" className="border-gray-600 hover:bg-gray-800">
              Explore Features
            </Button>
          </Link>
        </div>

        {/* Hero Image */}
        <div className="relative w-full max-w-4xl mx-auto rounded-xl overflow-hidden border border-gray-700 bg-gray-900 shadow-2xl">
          <div className="aspect-video bg-linear-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <BarChart size={48} className="mx-auto mb-4 text-gray-600" />
              <p className="text-gray-400">Your Project Dashboard Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Powerful Features for Every Team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to manage projects effectively in one unified platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border border-gray-700 hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-300 group">
                <CardContent className="pt-8">
                  <div className={`h-14 w-14 rounded-lg bg-linear-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold mb-3 text-white">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-900/50 border-y border-gray-800">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Loved by Teams Worldwide
            </h2>
            <p className="text-xl text-gray-400">
              See what our users have to say about Planexa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-800/50 border border-gray-700">
                <CardContent className="pt-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="h-12 w-12 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">10K+</p>
              <p className="text-gray-400">Active Teams</p>
            </div>
            <div>
              <p className="text-4xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">500K+</p>
              <p className="text-gray-400">Projects Managed</p>
            </div>
            <div>
              <p className="text-4xl font-bold bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">99.9%</p>
              <p className="text-gray-400">Uptime SLA</p>
            </div>
            <div>
              <p className="text-4xl font-bold bg-linear-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">24/7</p>
              <p className="text-gray-400">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-900/50 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full" suppressHydrationWarning>
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-blue-400 transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 to-purple-500/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of teams already using Planexa to streamline their projects, boost productivity, and deliver excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/onboarding">
              <Button size="lg" className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
                Start For Free <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-gray-600 hover:bg-gray-800">
              Schedule Demo
            </Button>
          </div>

          <p className="text-gray-400 text-sm mt-6">
            14 days free trial. No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-4 text-center text-gray-400">
        <div className="container mx-auto">
          <p>&copy; 2026 Planexa. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
