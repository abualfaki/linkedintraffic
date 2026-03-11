import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { link } from "fs";

export default defineSchema({
    // Users table - stores account info
    users: defineTable({
        clerkUserId: v.string(),                       // Links to Clerk authentication
        email: v.string(),
        createdAt: v.number(),                          // Timestamp for when the user was created   
    }).index("by_clerk_id", ["clerkUserId"]),           //Index for fast lookups if user data

    // Links table - stores shortened URLs
    links: defineTable({
        userId: v.id("users"),  // Which user created this link
        slug: v.string(),       // Short code (e.g., "abc123")
        destinationUrl: v.string(), // Where to redirect users
        utmParams: v.object({                           // Optional UTM parameters
            source: v.optional(v.string()),             // e.g. "linkedin"
            medium: v.optional(v.string()),             // e.g. "social"
            campaign: v.optional(v.string()),           // e.g. "product_launch"
            term: v.optional(v.string()),               // e.g. "saas-tool"
            content: v.optional(v.string()),            // e.g. "ad_1"
        }),
        isActive: v.boolean(),    // Users can Disable links without deleting them
        createdAt: v.number(),    // Timestamp for when the link was created
    })
        .index("by_user_id", ["userId"])    // Find all links for a user
        .index("by_slug", ["slug"]),          // Find link by short code


    // Clicks table - sores every click on your links for attribution and analytics
    clicks: defineTable({
        linkId: v.id("links"),       // Which link was clicked
        timestamp: v.number(),       // When the click happened
        userAgent:v.optional(v.string()),   // Optional: Store user agent for device/browser insights
        referer: v.optional(v.string()),    // Where the click came from (e.g., LinkedIn)
        ipAddress: v.optional(v.string()),  // For analytics
        country: v.optional(v.string())     // For location-based analytics
    })
        .index("by_link_id", ["linkId"])    // Get all clicks for a link
        .index("by_link_and_time", ["linkId", "timestamp"]), // Get time of clicks for time series analytics
});
