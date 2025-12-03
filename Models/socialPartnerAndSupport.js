import mongoose from "mongoose";

const { Schema, model } = mongoose;

const SocialPartnerSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String },
    website: { type: String },
    logo: { type: String },
    contact: {
        email: { type: String },
        phone: { type: String },
    },
    socialLinks: [
        {
            platform: { type: String },
            url: { type: String },
        }
    ],
}, { _id: false });

const SupportSchema = new Schema({
    title: { type: String },
    description: { type: String },
    contactEmail: { type: String },
    contactPhone: { type: String },
    links: [
        {
            label: { type: String },
            url: { type: String },
        }
    ]
}, { _id: false });

const SocialPartnerPageSchema = new Schema({
    hero: {
        title: { type: String },
        subtitle: { type: String },
        description: { type: String },
        image: { type: String }
    },
    socialPartners: {
        type: [SocialPartnerSchema],
        default: []
    },
    supportInfo: {
        type: [SupportSchema],
        default: []
    },
    cta: {
        title: { type: String },
        description: { type: String },
        buttons: [
            {
                label: { type: String },
                type: { type: String },
                url: { type: String }
            }
        ]
    },
    faqs: [
        {
            question: { type: String },
            answer: { type: String }
        }
    ],
}, { timestamps: true });

export default model("SocialPartnerPage", SocialPartnerPageSchema);
