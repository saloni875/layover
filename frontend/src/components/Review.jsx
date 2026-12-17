import { MessageSquareQuote } from "lucide-react";

function Review() {
    return (
        <section className="my-14 w-[92%] max-w-5xl rounded-3xl border border-[#DBEAFE] bg-[#F8FAFC] px-6 py-12 text-center sm:px-12 sm:py-16">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Customer Feedback
            </p>

            <h2 className="font-['Playfair_Display']  text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Your Experience
                <span className="text-[#2563EB]"> Matters.</span>
            </h2>

            <div className="mx-auto my-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                <MessageSquareQuote size={26} strokeWidth={1.7} />
            </div>

            <p className="mx-auto max-w-xl text-base font-medium leading-8 text-[#374151] sm:text-lg">
                We're looking forward to hearing from you.
            </p>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#6B7280]">
                Customer reviews and experiences will be featured here soon.
                Your feedback will help us make every shopping experience better.
            </p>

            <div className="mx-auto mt-7 h-1 w-12 rounded-full bg-[#2563EB]" />

        </section>
    );
}

export default Review;