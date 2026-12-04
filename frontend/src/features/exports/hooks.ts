import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { exportsQueryKey } from '#/lib/exports/query-key';
import { exportsQueryOptions } from './queries';
import { createDataExportRequest, getDataExportDownloadLinkRequest } from './api';

export function useDataExports( )
{
    return useQuery( exportsQueryOptions );
}

export function useCreateDataExport( )
{
    const queryClient = useQueryClient( );
    return useMutation(
    {
        mutationFn: ( ) => createDataExportRequest( ),
        onSuccess: ( ) =>
        {
            queryClient.invalidateQueries( { queryKey: exportsQueryKey } );
        }
    } );
}

export function useGetDataExportDownloadLink( )
{
    return useMutation(
    {
        mutationFn: ( exportId: string ) => getDataExportDownloadLinkRequest( exportId )
    } );
}