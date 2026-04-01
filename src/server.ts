import type { FastifyInstance } from 'fastify'
import fastify from 'fastify'

//logger vai trazer algumas informações de log do sistema.npm
const app: FastifyInstance = fastify({ logger: true });

app.listen(

    {
        port:3100,
    },
    () => console.log('Server Running...'),

);