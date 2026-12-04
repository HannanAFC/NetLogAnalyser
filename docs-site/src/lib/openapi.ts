import { createOpenAPI } from 'fumadocs-openapi/server';
import { env } from './env.ts';

export const openapi = createOpenAPI(
    {
        input:
        {
            my_schema: async( ) =>
                {
                    if ( env.openapiFile )
                    {
                        const { readFile } = await import( 'node:fs/promises' );
                        return JSON.parse( await readFile( env.openapiFile, 'utf8' ) );
                    }

                    const res = await fetch( env.openapiUrl as string );
                    return res.json( );
                }
        }
    } );
