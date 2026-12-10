Q4. Compare two local databases and two cloud databases
You can copy this table into your assignment.
Feature	AsyncStorage	SQLite	Supabase	Firebase Firestore
Type	Local key-value NoSQL	Local relational SQL	Cloud PostgreSQL SQL	Cloud document NoSQL
Data storage	Key-value pairs	Tables and rows	Tables and relationships	Collections and documents
Offline support	Yes, local storage	Yes, local storage	Requires internet	Offline cache available
Best use	Preferences and settings	Cart and local records	Orders and shared data	Real-time shared data
Scalability	Single-device storage	Device-level database	Managed cloud scaling	Managed cloud scaling

Documentation links:
1. AsyncStorage: https://react-native-async-storage.github.io/async-storage/
2. SQLite: https://docs.expo.dev/versions/latest/sdk/sqlite/
3. Supabase: https://supabase.com/docs
4. Firebase Firestore: https://firebase.google.com/docs/firestore
Q5. Choose the best database
Cafe feature	Selected database	Reason
Menu and prices	Supabase	Shared menu management
Favourite items	AsyncStorage	Simple local storage
Shopping cart	SQLite	Offline local records
Confirmed orders	Supabase	Central order management
Login session	SecureStore	Secure token storage

What happens if the internet stops for one hour?
- Menu and prices: Previously cached menu remains available.
- Favourite items: Continue working offline.
- Shopping cart: Continue working offline.
- Confirmed orders: Cannot sync until internet returns.
- Login session: Existing session can remain available if valid.
