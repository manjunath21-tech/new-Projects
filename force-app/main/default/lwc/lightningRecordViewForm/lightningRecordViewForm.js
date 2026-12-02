import { LightningElement, api } from 'lwc';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import ANNUAL_REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import TYPE_FIELD from '@salesforce/schema/Account.Type';
export default class LightningRecordViewForm extends LightningElement {
    @api recordId;
    accountObject = ACCOUNT_OBJECT;
    NAME_FIELD = NAME_FIELD; 
    ANNUAL_REVENUE_FIELD = ANNUAL_REVENUE_FIELD;
    TYPE_FIELD = TYPE_FIELD;
}