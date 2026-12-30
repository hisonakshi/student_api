use('studentDB');

// 1. Insert 5 student records
db.students.insertMany([
  { name: 'Rahul', age: 19, course: 'CSE' },
  { name: 'Priya', age: 21, course: 'IT' },
  { name: 'Aman', age: 22, course: 'CSE' },
  { name: 'Sneha', age: 20, course: 'ECE' },
  { name: 'Vikas', age: 23, course: 'IT' }
]);
print('Inserted records:', db.students.countDocuments());

// 2. Find all students older than 20
print('Students older than 20:');
db.students.find({ age: { $gt: 20 } }, { _id: 0 })
  .forEach(s => print(JSON.stringify(s)));

// 3. Update a student's age using $set
const u = db.students.updateOne({ name: 'Rahul' }, { $set: { age: 21 } });
print('Modified:', u.modifiedCount);
print(JSON.stringify(db.students.findOne({ name: 'Rahul' }, { _id: 0 })));

// 4. Delete one student
const d = db.students.deleteOne({ name: 'Vikas' });
print('Deleted:', d.deletedCount);
print('Remaining records:', db.students.countDocuments());
