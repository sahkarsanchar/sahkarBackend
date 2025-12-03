import mongoose from "mongoose";

const pressSchema = new mongoose.Schema(
    {
        hero: {
            title: String,
            subtitle: String,
        },
        latestPress: [
            {
                title: String,
                desc: String,
                img: String,
            },
        ],
        featuredReport: {
            title: String,
            desc1: String,
            desc2: String,
            img: String,
        },
        statements: [
            {
                name: String,
                quote: String,
                desc: String,
            },
        ],
        upcomingEvents: [
            {
                date: String,
                event: String,
                place: String,
            },
        ],
        subscribeSection: {
            title: String,
            desc: String,
        },
        pageId: {
            type: String,
            default: "press-statement-page",
        },
    },
    { timestamps: true }
);

export default mongoose.model("PressStatement", pressSchema);
