import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { AppComponent } from "./app.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { TransactionFormComponent } from "./components/transaction-form/transaction-form.component";
import { TransactionListComponent } from "./components/transaction-list/transaction-list.component";

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    TransactionFormComponent,
    TransactionListComponent,
  ],
  imports: [BrowserModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
