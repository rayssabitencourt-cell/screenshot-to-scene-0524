import { createFileRoute,notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { catalogOptions } from '@/lib/editorial.queries';
import { meta } from '@/lib/editorial';
import { EntryPage } from '@/components/entry-page';
import { Loading,Missing,RouteError } from '@/components/editorial-ui';
export const Route=createFileRoute('/estilista/$slug')({loader:async({context,params})=>{const data=await context.queryClient.ensureQueryData(catalogOptions());const entry=data.designers.find(e=>e.slug===params.slug);if(!entry)throw notFound();return {title:entry.title,excerpt:entry.excerpt};},head:({loaderData})=>meta(loaderData?.title??'Estilista',loaderData?.excerpt??'Uma leitura do ATELIER.'),pendingComponent:Loading,errorComponent:RouteError,notFoundComponent:Missing,component:DetailPage});
function DetailPage(){const{slug}=Route.useParams();const{data}=useSuspenseQuery(catalogOptions());const entry=data.designers.find(e=>e.slug===slug);if(!entry)return <Missing/>;const related=data.designers.filter(e=>e.id!==entry.id);return <EntryPage entry={entry} related={related} table="designers"/>}
