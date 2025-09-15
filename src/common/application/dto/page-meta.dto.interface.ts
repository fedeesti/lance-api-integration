import { PageOptionsDto } from './page-options.dto';

export interface IPageMetaDtoParameters {
  pageOptionsDto: PageOptionsDto;
  itemCount: number;
  baseUrl?: string;
}
