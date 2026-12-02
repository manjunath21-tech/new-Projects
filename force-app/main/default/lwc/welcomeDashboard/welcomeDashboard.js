import { LightningElement } from 'lwc';
import getAccounts from '@salesforce/apex/accountDashboard.getAccounts'
export default class WelcomeDashboard extends LightningElement {
messege = '';
accounts = [];
error;
    constructor(){
        super();
        this.messege = 'Welcome to the Dashboard'; //Initialilisng
        console.log('Constructor Called');
    }

    connectedcallback(){ //Loading the data
        this.loadAccounts();
        console.log('ConnectedCallBack Called');
    }
    loadAccounts(){
    getAccounts()
                .then(result =>{
                    this.accounts = result;
                })
                .catch(error =>{
                    this.error = error;
                })

    }
    
}