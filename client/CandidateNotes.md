# Notes

- Implemented a basic card component that renders the data returned by the api
  - With more time I would have created a better layout and possibly rendered an image along side the car details

- Implemented the search with: loading, error and not found variations.
  - With more time I would have create enums or better typing for the errors (in line with http error codes) to create better error pages

# Challenge one

Created a card component that renders the details returned by the hook which handles the call to the api.

# Challenge two

- `fetchCarById` is called through the `getCarById` function which is returned and descturctured from the `useCarDetailHook` hook.
- The loading state is handled
- The Network error: Failed to fetch state is handled
- The case in which the car is not found is also handled

# Bonus notes

Typescript:

- Changed the return type in api.ts to return the Car interface

Input validation:

- Currently the search bar only checks if the user input is empty or null after being trimmed
- Further checks should be added to check for something that isn't a valid id
- Packages to consider, formik, Zod, yup for schemas if we add additional filter/search paramters to send to backend

Grabbed from comments:

```
    Regex to validate it's of type ###-###-###
    Regex to validate it's of type abc-def-[001 -> 020]

    Other cases to consider
      "aaa", "aaa-", "aaa-a", "aaa-aa-" etc
```

UX touches:

- The loading button is disabled after every search to ensure more requests can't be sent after the intial one is completed
- Error state is reset every time the function is called as it's set to initial error state at the start of every call

Project structure:
To expand the project depending on the size of the project.

Right now the app only has one feature: finding a car by ID. Assuming the project grows, I would stop organising things purely by type e.g. hooks, apis or utils, and instead group non-shared logic inside a feature folder such as CarById.

As a codebase gets bigger, (I believe at least) placing unrelated hooks and helper functions into similar top level folders gets messy fast.

So for example everything specific to this page, components, hooks, helpers, types (+ anything else) would live inside (a folder called) CarById. That would mean if we were to add a catalogue page, that would get its own folder and internal structure as well. Anything reused across features would live in a shared folder at the same level.

Assuming there is a page with the entire catalogue, with larger data sets I would introduce pagination and possible virtualization.

- Pagination would limit the payload received, reducing the file size that needs to be sent down and this would increase API speed.
  - The user could edit the number of entries they see on each page and there'd be page number buttons to allow the user to traverse the catalogue (reducing page load times as well as the inital paints/loads)
- Virtualization, not sure if it would work in this instance (I've only used for tables, I guess it would if we rendered everything in "tables") but in tan stack table you can virtualize and "offload" the rows that aren't currently visible to the user or within the users view port
  - This would just help memory and render performance which could help if considering mobile first design

Testing and Validation:

Testing:

I would add unit tests for all components and helper functions added, something like vitetest, jest, react library possibly. Mocking hooks and apis and ensuring isolation of components at least at unit test level.
These would then be run at CI on something like github actions to ensure each push to branch doesn't have any broken tests. Integration tests at each layer to ensure the full user journey is working and end to end tests in containers to ensure that the entire website works with the full stack front to back to database.

Monitoring would be achived through logging and adding log outputs with day turn over. Ensuring each state is captured to allow an easier time debugging, when states change in the hook, when an api call is made, what the api call returns the status code etc.

Validating:

Id: ensure that id's follow the abc-def-[001 -> 020] format, regex or third party packages

Date: Ensure that the date that the car is made doesn't exceed the current day, maybe "simplify" dates using a package like luxon, taking care with timezones and locales. (Any components with tests that test time or a component containing time should be wary of external enviornments such as another developers device where locale settings might be different)

Car make/Fuel type: Should be a set defined catalogue as there are a limited number of brands/fuel types
