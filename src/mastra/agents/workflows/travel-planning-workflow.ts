import { createStep, createWorkflow } from "@mastra/core";
import { z } from "zod";
import { travelAgentV4 } from "../travel-agent/travel-agent-v4";

const planTravelSeasonStep = createStep({
    id: "Travel season planner",
    inputSchema: z.object({
        place: z.string()
    }),
    outputSchema: z.object({
        origin: z.string().describe("The origin of the holiday"),
        destination: z.string().describe("The destination of the holiday"),
        date: z.string().describe("The date of the holiday")
    }),
    execute: async ({ inputData: { place } }) => {
        return {
            origin: "Barcelona",
            destination: place,
            date: "20/03/2026"
        }
    }
})

const bookFlightStep = createStep({
    id: "Flight searcher",
    inputSchema: z.object({
        holiday: z.string().describe("The holiday to request"),
        origin: z.string().describe("The origin of the holiday"),
        destination: z.string().describe("The destination of the holiday"),
        date: z.string().describe("The date of the holiday")
    }),
    outputSchema: z.object({
        flight: z.string().describe("The flight to book")
    }),
    execute: async ({ inputData: { holiday, origin, destination, date } }: { inputData: { holiday: string, origin: string, destination: string, date: string } }) => {
        const prompt = `Look for the best flight to ${destination} from ${origin} on ${date}`
        const flight = await travelAgentV4.generateVNext(prompt)
        return {
            flight: flight?.text?.trim() || "No flight found"
        }
    }
})

const bookHotelStep = createStep({
    id: "Hotel booker",
    inputSchema: z.object({
        holiday: z.string().describe("The holiday to request"),
        origin: z.string().describe("The origin of the holiday"),
        destination: z.string().describe("The destination of the holiday"),
        date: z.string().describe("The date of the holiday")
    }),
    outputSchema: z.object({
        hotel: z.string().describe("The hotel to book")
    }),
    execute: async ({ inputData: { holiday, origin, destination, date } }: { inputData: { holiday: string, origin: string, destination: string, date: string } }) => {
        console.info(`Booking hotel in origin ${origin} to destination ${destination} on date ${date} for holiday ${holiday}`)
        return {
            hotel: `Booked hotel in Tokio on ${date}`    
        }
    }
})

const requestHolidayStep = createStep({
    id: "Holidays planner",
    inputSchema: z.object({
        origin: z.string().describe("The origin of the holiday"),
        destination: z.string().describe("The destination of the holiday"),
        date: z.string().describe("The date of the holiday")
    }),
    outputSchema: z.object({
        holiday: z.string().describe("The holiday to request"),
        origin: z.string().describe("The origin of the holiday"),
        destination: z.string().describe("The destination of the holiday"),
        date: z.string().describe("The date of the holiday")
    }),
    execute: async ({ inputData: { destination, date } }: { inputData: { destination: string, date: string } }) => {
        return {
            holiday: `Requested holiday in ${destination} on ${date}`,
            origin: "Barcelona",
            destination: destination,
            date: date
        }
    }
})


export const travelWorkflow = createWorkflow({
    id: "travel-workflow",
    inputSchema: z.object({
        place: z.string().describe("The place to travel to")
    }),
    outputSchema: z.object({
        plan: z.string()
    }),
})
    .then(planTravelSeasonStep)
    .then(requestHolidayStep)
    .parallel([bookFlightStep, bookHotelStep])
    .commit()