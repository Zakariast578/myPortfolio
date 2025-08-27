import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import bgTexture from "@/assets/bg-texture.png";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [ariaMessage, setAriaMessage] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Simulate async submit
            await new Promise((res) => setTimeout(res, 1200));

            toast.success("Message sent!", {
                description: "Thank you for reaching out. I'll get back to you soon.",
                duration: 3500,
            });
            setAriaMessage("Message sent! Thank you for reaching out.");
            setForm({ name: "", email: "", message: "" });
        } catch {
            toast.error("Something went wrong", {
                description: "Please try again in a moment.",
                duration: 3500,
            });
            setAriaMessage("Something went wrong. Please try again in a moment.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <section
                id="contact"
                aria-labelledby="contact-title"
                className="relative py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/30"
            >
                {/* Small decorative image (accessible-hidden) */}
                <img
                    src={bgTexture}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute right-4 top-4 h-20 w-20 object-cover opacity-20 dark:opacity-30"
                />

                <div className="mx-auto max-w-3xl">
                    <Motion.header
                        className="mb-8 text-center"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2
                            id="contact-title"
                            className="text-3xl font-bold tracking-tight sm:text-4xl"
                        >
                            Contact Me
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Let’s get in touch
                        </p>
                    </Motion.header>

                    <Motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.45 }}
                    >
                        <Card className="rounded-xl border border-border/70 bg-white/80 shadow-sm backdrop-blur dark:bg-slate-900/70">
                            <CardContent className="p-6 sm:p-8">
                                {/* aria-live region for toast messages */}
                                <p role="status" aria-live="polite" className="sr-only">
                                    {ariaMessage}
                                </p>

                                <form
                                    className="space-y-6"
                                    onSubmit={handleSubmit}
                                    aria-label="Contact form"
                                    aria-busy={loading ? "true" : "false"}
                                >
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="block text-sm font-medium text-muted-foreground"
                                            >
                                                Name
                                            </label>
                                            <Input
                                                id="name"
                                                name="name"
                                                type="text"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Your name"
                                                aria-label="Name"
                                                aria-required="true"
                                                className="mt-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="block text-sm font-medium text-muted-foreground"
                                            >
                                                Email
                                            </label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="you@example.com"
                                                aria-label="Email"
                                                aria-required="true"
                                                className="mt-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label
                                                htmlFor="message"
                                                className="block text-sm font-medium text-muted-foreground"
                                            >
                                                Message
                                            </label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                required
                                                rows={5}
                                                value={form.message}
                                                onChange={handleChange}
                                                placeholder="How can I help you?"
                                                aria-label="Message"
                                                aria-required="true"
                                                className="mt-1 resize-y focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 flex flex-col items-stretch md:items-end">
                                        <Button
                                            type="submit"
                                            size="lg"
                                            disabled={loading}
                                            aria-label="Send message"
                                            className="w-full md:w-auto transition-all duration-200 hover:shadow-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98]"
                                        >
                                            {loading ? "Sending..." : "Send Message"}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </Motion.div>
                </div>

                <Toaster position="top-right" richColors duration={3500} closeButton />
            </section>
        </>
    );
}
