import { LightningElement, api } from 'lwc';

export default class LightningRecordEditForm extends LightningElement {
    @api recordId;

    handleSuccess(event) {
    console.log('Account updated successfully:', event.detail.id);
}

handleError(event) {
    console.error('Error updating Account:', event.detail);
}
}