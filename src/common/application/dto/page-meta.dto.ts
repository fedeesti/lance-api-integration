import { IPageMetaDtoParameters } from './page-meta.dto.interface';

export class PageMetaDto {
  readonly page: number;

  readonly take: number;

  readonly itemCount: number;

  readonly pageCount: number;

  readonly previousPage: string | null;

  readonly nextPage: string | null;

  constructor({ pageOptionsDto, itemCount, baseUrl }: IPageMetaDtoParameters) {
    const { page, take, order, ...queryParams } = pageOptionsDto;
    this.page = page;
    this.take = take;
    this.itemCount = itemCount;
    this.pageCount = Math.ceil(itemCount / take);

    const generateQueryString = (newPage: number): string => {
      const query = new URLSearchParams({
        ...queryParams,
        page: newPage.toString(),
        take: take.toString(),
        order,
      });

      return `${baseUrl}?${query.toString()}`;
    };

    const hasPreviousPage = page > 1;
    const hasNextPage = page < this.pageCount;

    this.previousPage = hasPreviousPage ? generateQueryString(page - 1) : null;
    this.nextPage = hasNextPage ? generateQueryString(page + 1) : null;
  }
}
