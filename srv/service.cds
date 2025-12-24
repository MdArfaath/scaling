using { loadtest.cap as db } from '../db/schema';

// @path: '/requests'

// @restrict: [
//   { grant: ['READ'], to: 'ADMIN' }
// ]
service RequestService {

entity Requests as projection on db.Requests;

entity RequestItems as projection on db.RequestItems;

}
