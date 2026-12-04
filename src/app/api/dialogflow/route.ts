import dialogflow from '@google-cloud/dialogflow'

export const runtime = 'nodejs' // required for Dialogflow

const projectId = process.env.GOOGLE_PROJECT_ID as string

const credentials = JSON.parse(process.env.GOOGLE_KEY_FILE!)

credentials.private_key = credentials.private_key.replace(/\\n/g, '\n')

const sessionClient = new dialogflow.SessionsClient({
    credentials
})


function generateSessionId() {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  )
}


async function detectIntent(text: string, sessionId: string = generateSessionId()) {
    const sessionPath = sessionClient.projectAgentSessionPath(
        projectId,
        sessionId
    )


    const request = {
        session: sessionPath,
        queryInput: {
            text: {
                text,
                languageCode: 'en',
            },
        },
    }

    const responses = await sessionClient.detectIntent(request)

    const result = responses?.[0]?.queryResult

    if (!result) {
        return {
            sessionId,
            queryText: text,
            intent: {
                id: null,
                name: 'No intent detected',
                confidence: 0,
            },
            fulfillmentText: '',
            customPayloads: [],
            parameters: {},
            isFallback: true,
        }
    }

    const customPayloads =
        (result.fulfillmentMessages || [])
            .filter((m: any) => m.payload)
            .map((m: any) => m.payload)

    return {
        sessionId,
        queryText: result.queryText || text,

        intent: {
            id: result.intent?.name || null,
            name: result.intent?.displayName || 'Default Fallback Intent',
            confidence: result.intentDetectionConfidence || 0,
        },

        fulfillmentText: result.fulfillmentText || '',
        customPayloads,
        parameters: result.parameters?.fields || {},
        isFallback: result.intent?.isFallback || false,
    }
}


export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { message } = body

        if (!message) {
            return Response.json(
                { error: 'Message is required' },
                { status: 400 }
            )
        }

        const data = await detectIntent(message)

        return Response.json({
            success: true,
            data,
        })
    } catch (error) {
        console.error('Dialogflow error:', error)

        return Response.json(
            { success: false, error: 'Dialogflow request failed' },
            { status: 500 }
        )
    }
}
