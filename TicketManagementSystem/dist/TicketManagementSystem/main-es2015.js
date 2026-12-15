(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ "./$$_lazy_route_resource lazy recursive":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./components/login/login.module": [
		"./src/app/components/login/login.module.ts",
		"components-login-login-module"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(function() {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return __webpack_require__.e(ids[1]).then(function() {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = function webpackAsyncContextKeys() {
	return Object.keys(map);
};
webpackAsyncContext.id = "./$$_lazy_route_resource lazy recursive";
module.exports = webpackAsyncContext;

/***/ }),

/***/ "./node_modules/raw-loader/index.js!./src/app/app.component.html":
/*!**************************************************************!*\
  !*** ./node_modules/raw-loader!./src/app/app.component.html ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<!--The content below is only a placeholder and can be replaced.-->\n<div style=\"text-align:center\">\n  <h1>\n    Welcome to {{ title }}!\n  </h1>\n  <img width=\"300\" alt=\"Angular Logo\" src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj4KICAgIDxwYXRoIGZpbGw9IiNERDAwMzEiIGQ9Ik0xMjUgMzBMMzEuOSA2My4ybDE0LjIgMTIzLjFMMTI1IDIzMGw3OC45LTQzLjcgMTQuMi0xMjMuMXoiIC8+CiAgICA8cGF0aCBmaWxsPSIjQzMwMDJGIiBkPSJNMTI1IDMwdjIyLjItLjFWMjMwbDc4LjktNDMuNyAxNC4yLTEyMy4xTDEyNSAzMHoiIC8+CiAgICA8cGF0aCAgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyNSA1Mi4xTDY2LjggMTgyLjZoMjEuN2wxMS43LTI5LjJoNDkuNGwxMS43IDI5LjJIMTgzTDEyNSA1Mi4xem0xNyA4My4zaC0zNGwxNy00MC45IDE3IDQwLjl6IiAvPgogIDwvc3ZnPg==\">\n</div>\n<h2>Here are some links to help you start: </h2>\n<ul>\n  <li>\n    <h2><a target=\"_blank\" rel=\"noopener\" href=\"https://angular.io/tutorial\">Tour of Heroes</a></h2>\n  </li>\n  <li>\n    <h2><a target=\"_blank\" rel=\"noopener\" href=\"https://angular.io/cli\">CLI Documentation</a></h2>\n  </li>\n  <li>\n    <h2><a target=\"_blank\" rel=\"noopener\" href=\"https://blog.angular.io/\">Angular blog</a></h2>\n  </li>\n</ul>\n\n<router-outlet></router-outlet>\n"

/***/ }),

/***/ "./node_modules/raw-loader/index.js!./src/app/components/admin-panel/admin-panel.component.html":
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader!./src/app/components/admin-panel/admin-panel.component.html ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<p>admin-panel works!</p>\n<div class=\"admin-panel-container\">\n    <div class=\"ticket-management\">\n      <h2>Ticket Management</h2>\n      <mat-card *ngFor=\"let ticket of tickets\">\n        <mat-card-title>{{ ticket.title }}</mat-card-title>\n        <mat-card-content>\n          <p><strong>Priority:</strong> {{ ticket.priority }}</p>\n          <p><strong>Employee:</strong> {{ ticket.employeeName }}</p>\n          <p><strong>Position:</strong> {{ ticket.position }}</p>\n          <p><strong>Description:</strong> {{ ticket.description }}</p>\n        </mat-card-content>\n        <mat-card-actions>\n          <button mat-button color=\"warn\" (click)=\"deleteTicket(ticket.id)\">Delete</button>\n        </mat-card-actions>\n      </mat-card>\n    </div>\n  \n    <div class=\"user-management\">\n      <h2>User Management</h2>\n      <mat-card *ngFor=\"let user of users\">\n        <mat-card-title>{{ user.name }}</mat-card-title>\n        <mat-card-content>\n          <p><strong>Role:</strong> {{ user.role }}</p>\n          <button mat-button (click)=\"changeUserRole(user.name, 'Admin')\">Change to Admin</button>\n          <button mat-button (click)=\"changeUserRole(user.name, 'Staff')\">Change to Staff</button>\n        </mat-card-content>\n      </mat-card>\n    </div>\n  </div>\n  "

/***/ }),

/***/ "./node_modules/raw-loader/index.js!./src/app/components/ticket-form/ticket-form.component.html":
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader!./src/app/components/ticket-form/ticket-form.component.html ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"container mt-4\">\n    <h2>{{ isEditMode ? 'Edit Ticket' : 'Create Ticket' }}</h2>\n  \n    <form (ngSubmit)=\"saveTicket()\" #ticketForm=\"ngForm\">\n      <div class=\"form-group\">\n        <label>Employee Name</label>\n        <input type=\"text\" class=\"form-control\" required [(ngModel)]=\"ticket.employeeName\" name=\"employeeName\" />\n      </div>\n  \n      <div class=\"form-group\">\n        <label>Employee Code</label>\n        <input type=\"text\" class=\"form-control\" required [(ngModel)]=\"ticket.employeeCode\" name=\"employeeCode\" />\n      </div>\n  \n      <div class=\"form-group\">\n        <label>Position</label>\n        <select class=\"form-control\" required [(ngModel)]=\"ticket.position\" name=\"position\">\n          <option *ngFor=\"let position of positions\" [value]=\"position\">{{ position }}</option>\n        </select>\n      </div>\n  \n      <div class=\"form-group\">\n        <label>Priority</label>\n        <select class=\"form-control\" required [(ngModel)]=\"ticket.priority\" name=\"priority\">\n          <option *ngFor=\"let priority of priorities\" [value]=\"priority\">{{ priority }}</option>\n        </select>\n      </div>\n  \n      <div class=\"form-group\">\n        <label>Subject</label>\n        <input type=\"text\" class=\"form-control\" required [(ngModel)]=\"ticket.subject\" name=\"subject\" />\n      </div>\n  \n      <div class=\"form-group\">\n        <label>Description</label>\n        <textarea class=\"form-control\" rows=\"4\" required [(ngModel)]=\"ticket.description\" name=\"description\"></textarea>\n      </div>\n  \n      <button type=\"submit\" class=\"btn btn-success mt-3\">{{ isEditMode ? 'Update' : 'Submit' }}</button>\n    </form>\n  </div>\n  "

/***/ }),

/***/ "./node_modules/raw-loader/index.js!./src/app/components/tickets/tickets.component.html":
/*!*************************************************************************************!*\
  !*** ./node_modules/raw-loader!./src/app/components/tickets/tickets.component.html ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"container mt-4\">\r\n    <h2>All Tickets</h2>\r\n    <button class=\"btn btn-primary mb-3\" routerLink=\"/create-ticket\">Create Ticket</button>\r\n  \r\n    <table class=\"table table-bordered\">\r\n      <thead>\r\n        <tr>\r\n          <th>Employee Name</th>\r\n          <th>Position</th>\r\n          <th>Priority</th>\r\n          <th>Subject</th>\r\n          <th>Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody>\r\n        <tr *ngFor=\"let ticket of tickets\">\r\n          <td>{{ ticket.employeeName }}</td>\r\n          <td>{{ ticket.position }}</td>\r\n          <td>{{ ticket.priority }}</td>\r\n          <td>{{ ticket.subject }}</td>\r\n          <td>\r\n            <button class=\"btn btn-info btn-sm\" (click)=\"viewTicket(ticket.id)\">View</button>\r\n            <button class=\"btn btn-danger btn-sm\" (click)=\"deleteTicket(ticket.id)\">Delete</button>\r\n          </td>\r\n        </tr>\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n  "

/***/ }),

/***/ "./node_modules/raw-loader/index.js!./src/app/dashboard/dashboard.component.html":
/*!******************************************************************************!*\
  !*** ./node_modules/raw-loader!./src/app/dashboard/dashboard.component.html ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"dashboard-container\">\n    <mat-card class=\"summary-card\" *ngIf=\"isAdmin\">\n      <mat-card-title>Total Tickets</mat-card-title>\n      <mat-card-content>{{ totalTickets }}</mat-card-content>\n    </mat-card>\n  \n    <mat-card class=\"summary-card\">\n      <mat-card-title>Open Tickets</mat-card-title>\n      <mat-card-content>{{ openTickets }}</mat-card-content>\n    </mat-card>\n  \n    <div style=\"margin-top: 20px; width: 100%;\">\n      <button mat-raised-button color=\"primary\" routerLink=\"/tickets\">View Tickets</button>\n      <button mat-raised-button color=\"accent\" routerLink=\"/create-ticket\">Create Ticket</button>\n      <button mat-button color=\"warn\" (click)=\"logout()\">Logout</button>\n    </div>\n  </div>\n  "

/***/ }),

/***/ "./src/app/app-routing.module.ts":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm2015/router.js");
/* harmony import */ var _components_ticket_form_ticket_form_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/ticket-form/ticket-form.component */ "./src/app/components/ticket-form/ticket-form.component.ts");
/* harmony import */ var _components_tickets_tickets_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/tickets/tickets.component */ "./src/app/components/tickets/tickets.component.ts");
/* harmony import */ var _components_admin_panel_admin_panel_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/admin-panel/admin-panel.component */ "./src/app/components/admin-panel/admin-panel.component.ts");
/* harmony import */ var _guard_auth_guard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./guard/auth.guard */ "./src/app/guard/auth.guard.ts");
/* harmony import */ var _guard_admin_guard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./guard/admin.guard */ "./src/app/guard/admin.guard.ts");








const routes = [
    { path: '', component: _components_tickets_tickets_component__WEBPACK_IMPORTED_MODULE_4__["TicketsComponent"], canActivate: [_guard_auth_guard__WEBPACK_IMPORTED_MODULE_6__["AuthGuard"]] },
    { path: 'ticket/:id', component: _components_ticket_form_ticket_form_component__WEBPACK_IMPORTED_MODULE_3__["TicketFormComponent"], canActivate: [_guard_auth_guard__WEBPACK_IMPORTED_MODULE_6__["AuthGuard"]] },
    { path: 'create-ticket', component: _components_ticket_form_ticket_form_component__WEBPACK_IMPORTED_MODULE_3__["TicketFormComponent"], canActivate: [_guard_auth_guard__WEBPACK_IMPORTED_MODULE_6__["AuthGuard"]] },
    { path: 'admin', component: _components_admin_panel_admin_panel_component__WEBPACK_IMPORTED_MODULE_5__["AdminPanelComponent"], canActivate: [_guard_admin_guard__WEBPACK_IMPORTED_MODULE_7__["AdminGuard"]] },
    { path: 'login', loadChildren: './components/login/login.module#LoginModule' }
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
    })
], AppRoutingModule);



/***/ }),

/***/ "./src/app/app.component.css":
/*!***********************************!*\
  !*** ./src/app/app.component.css ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuY3NzIn0= */"

/***/ }),

/***/ "./src/app/app.component.ts":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");


let AppComponent = class AppComponent {
    constructor() {
        this.title = 'TicketManagementSystem';
    }
};
AppComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
        selector: 'app-root',
        template: __webpack_require__(/*! raw-loader!./app.component.html */ "./node_modules/raw-loader/index.js!./src/app/app.component.html"),
        styles: [__webpack_require__(/*! ./app.component.css */ "./src/app/app.component.css")]
    })
], AppComponent);



/***/ }),

/***/ "./src/app/app.module.ts":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm2015/platform-browser.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app-routing.module */ "./src/app/app-routing.module.ts");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./app.component */ "./src/app/app.component.ts");
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/platform-browser/animations */ "./node_modules/@angular/platform-browser/fesm2015/animations.js");
/* harmony import */ var _components_ticket_form_ticket_form_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/ticket-form/ticket-form.component */ "./src/app/components/ticket-form/ticket-form.component.ts");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm2015/dialog.js");
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/button */ "./node_modules/@angular/material/esm2015/button.js");
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/form-field */ "./node_modules/@angular/material/esm2015/form-field.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm2015/input.js");
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/select */ "./node_modules/@angular/material/esm2015/select.js");
/* harmony import */ var _dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./dashboard/dashboard.component */ "./src/app/dashboard/dashboard.component.ts");
/* harmony import */ var _components_admin_panel_admin_panel_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/admin-panel/admin-panel.component */ "./src/app/components/admin-panel/admin-panel.component.ts");














let AppModule = class AppModule {
};
AppModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["NgModule"])({
        declarations: [
            _app_component__WEBPACK_IMPORTED_MODULE_4__["AppComponent"],
            _components_ticket_form_ticket_form_component__WEBPACK_IMPORTED_MODULE_6__["TicketFormComponent"],
            _dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_12__["DashboardComponent"],
            _components_admin_panel_admin_panel_component__WEBPACK_IMPORTED_MODULE_13__["AdminPanelComponent"]
        ],
        imports: [
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__["BrowserModule"],
            _app_routing_module__WEBPACK_IMPORTED_MODULE_3__["AppRoutingModule"],
            _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_5__["BrowserAnimationsModule"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__["MatDialogModule"],
            _angular_material_button__WEBPACK_IMPORTED_MODULE_8__["MatButtonModule"],
            _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__["MatFormFieldModule"],
            _angular_material_input__WEBPACK_IMPORTED_MODULE_10__["MatInputModule"],
            _angular_material_select__WEBPACK_IMPORTED_MODULE_11__["MatSelectModule"],
        ],
        providers: [],
        bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_4__["AppComponent"]]
    })
], AppModule);



/***/ }),

/***/ "./src/app/components/admin-panel/admin-panel.component.css":
/*!******************************************************************!*\
  !*** ./src/app/components/admin-panel/admin-panel.component.css ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".admin-panel-container {\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: vertical;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: column;\r\n    gap: 40px;\r\n  }\r\n  \r\n  .ticket-management,\r\n  .user-management {\r\n    padding: 20px;\r\n  }\r\n  \r\n  mat-card {\r\n    margin-bottom: 20px;\r\n  }\r\n  \r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9hZG1pbi1wYW5lbC9hZG1pbi1wYW5lbC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksb0JBQWE7SUFBYixhQUFhO0lBQ2IsNEJBQXNCO0lBQXRCLDZCQUFzQjtZQUF0QixzQkFBc0I7SUFDdEIsU0FBUztFQUNYOztFQUVBOztJQUVFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLG1CQUFtQjtFQUNyQiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvYWRtaW4tcGFuZWwvYWRtaW4tcGFuZWwuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5hZG1pbi1wYW5lbC1jb250YWluZXIge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBnYXA6IDQwcHg7XHJcbiAgfVxyXG4gIFxyXG4gIC50aWNrZXQtbWFuYWdlbWVudCxcclxuICAudXNlci1tYW5hZ2VtZW50IHtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgfVxyXG4gIFxyXG4gIG1hdC1jYXJkIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgfVxyXG4gICJdfQ== */"

/***/ }),

/***/ "./src/app/components/admin-panel/admin-panel.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/components/admin-panel/admin-panel.component.ts ***!
  \*****************************************************************/
/*! exports provided: AdminPanelComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminPanelComponent", function() { return AdminPanelComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var src_app_models_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/models/auth.service */ "./src/app/models/auth.service.ts");
/* harmony import */ var src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/ticket.service */ "./src/app/services/ticket.service.ts");




let AdminPanelComponent = class AdminPanelComponent {
    constructor(ticketService, authService) {
        this.ticketService = ticketService;
        this.authService = authService;
        this.users = [];
        this.tickets = [];
    }
    ngOnInit() {
        this.loadTickets();
        // You can load users from your API if needed
        this.loadUsers();
    }
    loadTickets() {
        this.ticketService.getTickets().subscribe(tickets => {
            this.tickets = tickets;
        });
    }
    loadUsers() {
        // Replace with a real API call to fetch users
        this.users = [
            { name: 'John Doe', role: 'Admin' },
            { name: 'Jane Doe', role: 'Staff' },
        ];
    }
    changeUserRole(userId, role) {
        // Call API to update user role
        alert(`Changing role of ${userId} to ${role}`);
    }
    deleteTicket(ticketId) {
        if (confirm('Are you sure you want to delete this ticket?')) {
            this.ticketService.deleteTicket(ticketId).subscribe(() => {
                this.loadTickets();
            });
        }
    }
};
AdminPanelComponent.ctorParameters = () => [
    { type: src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_3__["TicketService"] },
    { type: src_app_models_auth_service__WEBPACK_IMPORTED_MODULE_2__["AuthService"] }
];
AdminPanelComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
        selector: 'app-admin-panel',
        template: __webpack_require__(/*! raw-loader!./admin-panel.component.html */ "./node_modules/raw-loader/index.js!./src/app/components/admin-panel/admin-panel.component.html"),
        styles: [__webpack_require__(/*! ./admin-panel.component.css */ "./src/app/components/admin-panel/admin-panel.component.css")]
    })
], AdminPanelComponent);



/***/ }),

/***/ "./src/app/components/ticket-form/ticket-form.component.css":
/*!******************************************************************!*\
  !*** ./src/app/components/ticket-form/ticket-form.component.css ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".container {\r\n    max-width: 800px;\r\n    margin: auto;\r\n  }\r\n  \r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy90aWNrZXQtZm9ybS90aWNrZXQtZm9ybS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksZ0JBQWdCO0lBQ2hCLFlBQVk7RUFDZCIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvdGlja2V0LWZvcm0vdGlja2V0LWZvcm0uY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250YWluZXIge1xyXG4gICAgbWF4LXdpZHRoOiA4MDBweDtcclxuICAgIG1hcmdpbjogYXV0bztcclxuICB9XHJcbiAgIl19 */"

/***/ }),

/***/ "./src/app/components/ticket-form/ticket-form.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/components/ticket-form/ticket-form.component.ts ***!
  \*****************************************************************/
/*! exports provided: TicketFormComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TicketFormComponent", function() { return TicketFormComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm2015/router.js");
/* harmony import */ var src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/ticket.service */ "./src/app/services/ticket.service.ts");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm2015/snack-bar.js");





let TicketFormComponent = class TicketFormComponent {
    constructor(route, router, ticketService, snackBar) {
        this.route = route;
        this.router = router;
        this.ticketService = ticketService;
        this.snackBar = snackBar;
        this.ticket = {
            employeeName: '',
            employeeCode: '',
            position: 'Trainee',
            priority: 'Medium',
            subject: '',
            description: ''
        };
        this.ticketId = null;
        this.isEditMode = false;
        this.positions = ['Trainee', 'Developer', 'Manager', 'Higher Management'];
        this.priorities = ['Low', 'Medium', 'High'];
    }
    ngOnInit() {
        this.ticketId = Number(this.route.snapshot.paramMap.get('id'));
        if (this.ticketId) {
            this.isEditMode = true;
            this.ticketService.getTicketById(this.ticketId).subscribe({
                next: (data) => {
                    this.ticket = data;
                },
                error: () => {
                    this.snackBar.open('Error loading ticket', 'Close', { duration: 3000 });
                }
            });
        }
    }
    saveTicket() {
        if (this.isEditMode) {
            this.ticketService.updateTicket(this.ticketId, this.ticket).subscribe(() => {
                this.snackBar.open('Ticket updated', 'Close', { duration: 3000 });
                this.router.navigate(['/']);
            });
        }
        else {
            this.ticketService.createTicket(this.ticket).subscribe(() => {
                this.snackBar.open('Ticket created', 'Close', { duration: 3000 });
                this.router.navigate(['/']);
            });
        }
    }
};
TicketFormComponent.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["ActivatedRoute"] },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] },
    { type: src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_3__["TicketService"] },
    { type: _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__["MatSnackBar"] }
];
TicketFormComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
        selector: 'app-ticket-form',
        template: __webpack_require__(/*! raw-loader!./ticket-form.component.html */ "./node_modules/raw-loader/index.js!./src/app/components/ticket-form/ticket-form.component.html"),
        styles: [__webpack_require__(/*! ./ticket-form.component.css */ "./src/app/components/ticket-form/ticket-form.component.css")]
    })
], TicketFormComponent);



/***/ }),

/***/ "./src/app/components/tickets/tickets.component.css":
/*!**********************************************************!*\
  !*** ./src/app/components/tickets/tickets.component.css ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".container {\r\n    max-width: 900px;\r\n    margin: auto;\r\n  }\r\n  \r\n  table {\r\n    background-color: white;\r\n  }\r\n  \r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy90aWNrZXRzL3RpY2tldHMuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGdCQUFnQjtJQUNoQixZQUFZO0VBQ2Q7O0VBRUE7SUFDRSx1QkFBdUI7RUFDekIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3RpY2tldHMvdGlja2V0cy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDkwMHB4O1xyXG4gICAgbWFyZ2luOiBhdXRvO1xyXG4gIH1cclxuICBcclxuICB0YWJsZSB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbiAgIl19 */"

/***/ }),

/***/ "./src/app/components/tickets/tickets.component.ts":
/*!*********************************************************!*\
  !*** ./src/app/components/tickets/tickets.component.ts ***!
  \*********************************************************/
/*! exports provided: TicketsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TicketsComponent", function() { return TicketsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/ticket.service */ "./src/app/services/ticket.service.ts");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm2015/router.js");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm2015/snack-bar.js");





let TicketsComponent = class TicketsComponent {
    constructor(ticketService, router, snackBar) {
        this.ticketService = ticketService;
        this.router = router;
        this.snackBar = snackBar;
        this.tickets = [];
    }
    ngOnInit() {
        this.loadTickets();
    }
    loadTickets() {
        this.ticketService.getTickets().subscribe({
            next: (tickets) => {
                this.tickets = tickets;
            },
            error: () => {
                this.snackBar.open('Failed to load tickets', 'Close', { duration: 3000 });
            }
        });
    }
    viewTicket(id) {
        this.router.navigate(['/ticket', id]);
    }
    deleteTicket(id) {
        if (confirm('Are you sure you want to delete this ticket?')) {
            this.ticketService.deleteTicket(id).subscribe({
                next: () => {
                    this.snackBar.open('Ticket deleted', 'Close', { duration: 2000 });
                    this.loadTickets();
                },
                error: () => {
                    this.snackBar.open('Failed to delete ticket', 'Close', { duration: 3000 });
                }
            });
        }
    }
};
TicketsComponent.ctorParameters = () => [
    { type: src_app_services_ticket_service__WEBPACK_IMPORTED_MODULE_2__["TicketService"] },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"] },
    { type: _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__["MatSnackBar"] }
];
TicketsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
        selector: 'app-tickets',
        template: __webpack_require__(/*! raw-loader!./tickets.component.html */ "./node_modules/raw-loader/index.js!./src/app/components/tickets/tickets.component.html"),
        styles: [__webpack_require__(/*! ./tickets.component.css */ "./src/app/components/tickets/tickets.component.css")]
    })
], TicketsComponent);



/***/ }),

/***/ "./src/app/dashboard/dashboard.component.css":
/*!***************************************************!*\
  !*** ./src/app/dashboard/dashboard.component.css ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".dashboard-container {\r\n    display: -webkit-box;\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 20px;\r\n    padding: 20px;\r\n  }\r\n  \r\n  .summary-card {\r\n    width: 250px;\r\n    background-color: #f8f9fa;\r\n  }\r\n  \r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvZGFzaGJvYXJkL2Rhc2hib2FyZC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksb0JBQWE7SUFBYixhQUFhO0lBQ2IsZUFBZTtJQUNmLFNBQVM7SUFDVCxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxZQUFZO0lBQ1oseUJBQXlCO0VBQzNCIiwiZmlsZSI6InNyYy9hcHAvZGFzaGJvYXJkL2Rhc2hib2FyZC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmRhc2hib2FyZC1jb250YWluZXIge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtd3JhcDogd3JhcDtcclxuICAgIGdhcDogMjBweDtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgfVxyXG4gIFxyXG4gIC5zdW1tYXJ5LWNhcmQge1xyXG4gICAgd2lkdGg6IDI1MHB4O1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y4ZjlmYTtcclxuICB9XHJcbiAgIl19 */"

/***/ }),

/***/ "./src/app/dashboard/dashboard.component.ts":
/*!**************************************************!*\
  !*** ./src/app/dashboard/dashboard.component.ts ***!
  \**************************************************/
/*! exports provided: DashboardComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardComponent", function() { return DashboardComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _models_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../models/auth.service */ "./src/app/models/auth.service.ts");



let DashboardComponent = class DashboardComponent {
    constructor(authService) {
        this.authService = authService;
        this.isAdmin = false;
        this.isStaff = false;
        this.totalTickets = 0;
        this.openTickets = 0;
    }
    ngOnInit() {
        this.isAdmin = this.authService.isAdmin();
        this.isStaff = this.authService.isStaff();
        // Mock stats — replace with service call later
        this.totalTickets = 18;
        this.openTickets = 6;
    }
};
DashboardComponent.ctorParameters = () => [
    { type: _models_auth_service__WEBPACK_IMPORTED_MODULE_2__["AuthService"] }
];
DashboardComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
        selector: 'app-dashboard',
        template: __webpack_require__(/*! raw-loader!./dashboard.component.html */ "./node_modules/raw-loader/index.js!./src/app/dashboard/dashboard.component.html"),
        styles: [__webpack_require__(/*! ./dashboard.component.css */ "./src/app/dashboard/dashboard.component.css")]
    })
], DashboardComponent);



/***/ }),

/***/ "./src/app/guard/admin.guard.ts":
/*!**************************************!*\
  !*** ./src/app/guard/admin.guard.ts ***!
  \**************************************/
/*! exports provided: AdminGuard */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminGuard", function() { return AdminGuard; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm2015/router.js");
/* harmony import */ var _models_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../models/auth.service */ "./src/app/models/auth.service.ts");




let AdminGuard = class AdminGuard {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
    }
    canActivate(route, state) {
        const user = this.authService.getUser();
        if (this.authService.isLoggedIn() && user.role === 'Admin') {
            return true;
        }
        else {
            this.router.navigate(['/']);
            return false;
        }
    }
};
AdminGuard.ctorParameters = () => [
    { type: _models_auth_service__WEBPACK_IMPORTED_MODULE_3__["AuthService"] },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }
];
AdminGuard = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
        providedIn: 'root'
    })
], AdminGuard);



/***/ }),

/***/ "./src/app/guard/auth.guard.ts":
/*!*************************************!*\
  !*** ./src/app/guard/auth.guard.ts ***!
  \*************************************/
/*! exports provided: AuthGuard */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AuthGuard", function() { return AuthGuard; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm2015/router.js");
/* harmony import */ var _models_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../models/auth.service */ "./src/app/models/auth.service.ts");




let AuthGuard = class AuthGuard {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
    }
    canActivate(route, state) {
        if (this.authService.isLoggedIn()) {
            return true;
        }
        else {
            this.router.navigate(['/login']);
            return false;
        }
    }
};
AuthGuard.ctorParameters = () => [
    { type: _models_auth_service__WEBPACK_IMPORTED_MODULE_3__["AuthService"] },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }
];
AuthGuard = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
        providedIn: 'root'
    })
], AuthGuard);



/***/ }),

/***/ "./src/app/models/auth.service.ts":
/*!****************************************!*\
  !*** ./src/app/models/auth.service.ts ***!
  \****************************************/
/*! exports provided: AuthService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AuthService", function() { return AuthService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm2015/http.js");



let AuthService = class AuthService {
    constructor(http) {
        this.http = http;
        this.baseUrl = 'http://localhost:5000/api/users/';
    }
    login(credentials) {
        return this.http.post(this.baseUrl + 'login', credentials);
    }
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }
    getUser() {
        return JSON.parse(localStorage.getItem('user') || '{}');
    }
    isLoggedIn() {
        return !!localStorage.getItem('user');
    }
    logout() {
        localStorage.removeItem('user');
    }
    getUserRole() {
        const user = this.getUser();
        return user.role || '';
    }
    isAdmin() {
        return this.getUserRole() === 'Admin';
    }
    isStaff() {
        return this.getUserRole() === 'Staff';
    }
};
AuthService.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] }
];
AuthService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
        providedIn: 'root'
    })
], AuthService);



/***/ }),

/***/ "./src/app/services/ticket.service.ts":
/*!********************************************!*\
  !*** ./src/app/services/ticket.service.ts ***!
  \********************************************/
/*! exports provided: TicketService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TicketService", function() { return TicketService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm2015/http.js");



let TicketService = class TicketService {
    constructor(http) {
        this.http = http;
        this.baseUrl = 'http://localhost:5000/api/tickets';
    }
    getTickets() {
        return this.http.get(this.baseUrl);
    }
    getTicketById(id) {
        return this.http.get(`${this.baseUrl}/${id}`);
    }
    createTicket(ticket) {
        return this.http.post(this.baseUrl, ticket);
    }
    updateTicket(id, ticket) {
        return this.http.put(`${this.baseUrl}/${id}`, ticket);
    }
    deleteTicket(id) {
        return this.http.delete(`${this.baseUrl}/${id}`);
    }
};
TicketService.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] }
];
TicketService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
        providedIn: 'root'
    })
], TicketService);



/***/ }),

/***/ "./src/environments/environment.ts":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "./src/main.ts":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm2015/core.js");
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ "./node_modules/@angular/platform-browser-dynamic/fesm2015/platform-browser-dynamic.js");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "./src/app/app.module.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./environments/environment */ "./src/environments/environment.ts");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
}
Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(err => console.error(err));


/***/ }),

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! E:\Prajwal\TMS\Angular\TicketManagementSystem\src\main.ts */"./src/main.ts");


/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main-es2015.js.map