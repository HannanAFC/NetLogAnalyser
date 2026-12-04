import { queryOptions } from '@tanstack/react-query';
import { exportsQueryKey } from '#/lib/exports/query-key';
import { getDataExportsRequest } from './api';

export const exportsQueryOptions = queryOptions(
{
	queryKey: exportsQueryKey,
	queryFn: getDataExportsRequest
} );