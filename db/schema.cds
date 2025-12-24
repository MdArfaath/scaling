namespace loadtest.cap;

using { cuid, managed } from '@sap/cds/common';

/* PARENT ENTITY */
entity Requests : cuid, managed {

  @mandatory
  title        : String(100);

  @mandatory
  payloadSize  : Integer;

  status       : String(20) default 'NEW';

  createdBy    : String(80);

  source       : String(20);   // Fiori | Postman

  Items : Composition of many RequestItems
            on Items.parent = $self;
}


/* CHILD ENTITY (COMPOSED) */
entity RequestItems : cuid, managed {

  parent : Association to Requests;

  @mandatory
  itemName : String(100);

  quantity : Integer;

  remarks  : String(200);
}
