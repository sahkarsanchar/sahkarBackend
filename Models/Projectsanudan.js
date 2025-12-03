import mongoose from 'mongoose';

const GrantPageSchema = new mongoose.Schema({
    hero: {
        title: { type: String },
        subtitle: { type: String },
        description: { type: String }
    },
    categories: [
        { id: { type: String }, label: { type: String }, icon: { type: String } }
    ],
    achievements: [
        { icon: { type: String }, value: { type: String }, label: { type: String }, color: { type: String } }
    ],
    grantTypes: [
        {
            title: { type: String },
            amount: { type: String },
            duration: { type: String },
            description: { type: String },
            benefits: [{ type: String }],
            gradient: { type: String },
            popular: { type: Boolean },
            applications: { type: Number }
        }
    ],
    successStories: [
        { title: { type: String }, location: { type: String }, amount: { type: String }, impact: { type: String }, description: { type: String }, image: { type: String }, year: { type: String }, category: { type: String } }
    ],
    eligibilityCriteria: [
        { icon: { type: String }, title: { type: String }, description: { type: String } }
    ],
    applicationProcess: [
        { step: { type: String }, title: { type: String }, description: { type: String }, icon: { type: String }, color: { type: String } }
    ],
    faqs: [
        { question: { type: String }, answer: { type: String } }
    ],
    requiredDocuments: [{ type: String }],
    cta: {
        title: { type: String },
        description: { type: String },
        buttons: [
            { label: { type: String }, type: { type: String }, url: { type: String } }
        ]
    }
}, { timestamps: true });

export default mongoose.model('GrantPage', GrantPageSchema);
