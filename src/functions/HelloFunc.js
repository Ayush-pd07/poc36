const { app } = require('@azure/functions');

app.http('HelloFunc', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: async (request, context) => {

        context.log("HTTP triggered");

        const name = request.query.get('name') || "Guest";

        return {
            body: `Hello ${name}`
        };
    }
});