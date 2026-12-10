import { queryOptions } from '@tanstack/react-query';
import { getCatalog } from './editorial.functions';
export const catalogOptions = () => queryOptions({queryKey:['catalog'],queryFn:()=>getCatalog(),staleTime:120000});
