// Switch to (and create) the database
use('studentDB');

// Create the collection
printjson(db.createCollection('students'));
print('Current database:', db.getName());
print('Collections:', db.getCollectionNames().join(', '));
