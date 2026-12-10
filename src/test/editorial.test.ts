import { describe,it,expect } from 'vitest';
import { entrySchema,newsletterSchema,filterEntries,slugify,type Entry } from '@/lib/editorial';
const publication={table:'articles',title:'Um novo editorial',slug:'um-novo-editorial',excerpt:'Um resumo editorial suficientemente completo.',content:'Este é um conteúdo editorial com mais de quarenta caracteres para publicar.',category:'tendencias',image_url:'editorial:cover',image_alt:'Imagem ilustrativa de uma composição de moda',source_url:'',source_label:'',published_at:'2026-12-10T10:00:00Z',status:'draft',featured:false,demo:true};
describe('Editorial publishing rules',()=>{
 it('allows a demonstrative editorial without a factual source',()=>{expect(entrySchema.safeParse(publication).success).toBe(true)});
 it('requires a named source for factual content',()=>{expect(entrySchema.safeParse({...publication,demo:false}).success).toBe(false);expect(entrySchema.safeParse({...publication,demo:false,source_url:'https://fashionhistory.fitnyc.edu/1920-1929/',source_label:'FIT'}).success).toBe(true)});
 it('rejects unsafe image addresses',()=>{expect(entrySchema.safeParse({...publication,image_url:'javascript:alert(1)'}).success).toBe(false)});
 it('does not accept an unknown publication state',()=>{expect(entrySchema.safeParse({...publication,status:'unknown'}).success).toBe(false)});
});
describe('Reader choices',()=>{
 it('requires explicit newsletter consent',()=>{expect(newsletterSchema.safeParse({email:'reader@example.com',consent:false}).success).toBe(false);expect(newsletterSchema.safeParse({email:'reader@example.com',consent:true}).success).toBe(true)});
 it('rejects invalid email addresses',()=>{expect(newsletterSchema.safeParse({email:'not-an-email',consent:true}).success).toBe(false)});
 it('searches without accent or case sensitivity and respects category',()=>{const entries=[{title:'A elegância da alfaiataria',excerpt:'Novas proporções',category:'moda-feminina'},{title:'Elegância em movimento',excerpt:'Um novo ritmo',category:'moda-masculina'}] as Entry[];expect(filterEntries(entries,'ELEGANCIA','moda-feminina').map(e=>e.title)).toEqual(['A elegância da alfaiataria']);expect(filterEntries(entries,'inexistente')).toHaveLength(0)});
 it('creates a safe Portuguese publication slug',()=>{expect(slugify(' História da Moda: referências! ')).toBe('historia-da-moda-referencias')});
});
