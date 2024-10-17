 import { Injectable } from '@angular/core';
import * as _ from 'underscore';
@Injectable({
    providedIn: 'root'
})

export class PagerService {
    public pageItems = 5

    pager: any = {};
    page = 5
    // paged items
    pagedItems: any[];
    allItems: any[];
    showPageOption = true;

    onSearch(searchFilter: string) {
        if (searchFilter === '') {
            this.pageItems = 5;
            this.setPage(1);
            this.showPageOption = true;
        } else {
            this.pageItems = 10000;
            this.setPage(1)
            this.showPageOption = false;
        }
    }

    getPager(totalItems: number, currentPage: number = 1, pageSize: number = this.pageItems) {
        // calculate total pages
        let totalPages = Math.ceil(totalItems / pageSize);

        this.pageItems = pageSize;

        let startPage: number, endPage: number;

        if (totalPages <= 5) {
            startPage = 1;
            endPage = totalPages;
        } else {
            if (currentPage <= 3) {
                startPage = 1;
                endPage = 5;
            } else if (currentPage + 1 >= totalPages) {
                startPage = totalPages - 4;
                endPage = totalPages;
            } else {
                startPage = currentPage - 2;
                endPage = currentPage + 2;
            }
        }

        // calculate start and end item indexes
        let startIndex = (currentPage - 1) * this.pageItems;
        let endIndex = Math.min(startIndex + this.pageItems - 1, totalItems - 1);

        // create an array of pages to ng-repeat in the pager control
        let pages = _.range(startPage, endPage + 1);

        // return object with all pager properties required by the view
        return {
            totalItems: totalItems,
            currentPage: currentPage,
            pageSize: this.pageItems,
            totalPages: totalPages,
            startPage: startPage,
            endPage: endPage,
            startIndex: startIndex,
            endIndex: endIndex,
            pages: pages
        };
    }

    setItems(items: any[]) {
        this.allItems = items;
        this.allItems = [...this.allItems];
    }

    setPage(page: number) {

        this.page = page
        // if (this.page < 1 || this.page > this.pager.totalPages) {
        //     return;
        // }

        // get pager object from service
        this.pager = this.getPager(this.allItems.length, this.page);

        // get current page of items
        this.pagedItems = this.allItems.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }
}
