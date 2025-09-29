// import { Datagrid, List, TextField, ReferenceField, NumberField } from "react-admin";

// export const LessonList = () => {
//   return (
//     <List>
//       <Datagrid rowClick="edit">
//         <TextField source="id" />
//         <TextField source="title" />
//         <ReferenceField source="unitId" reference="units" />
//         <NumberField source="order" />
//       </Datagrid>
//     </List>
//   );
// };


import { Datagrid, List, TextField, ReferenceField, NumberField } from "react-admin";

export const LessonList = () => {
  return (
    <List>
      <Datagrid rowClick="edit">
        <TextField source="id" />
        <TextField source="title" />
        
        {/* Show Unit Title */}
        <ReferenceField source="unitId" reference="units" label="Unit">
          <TextField source="title" />
        </ReferenceField>

        {/* Show Course Title through Unit -> Course relation */}
        <ReferenceField source="unitId" reference="units" label="Course">
          <ReferenceField source="courseId" reference="courses">
            <TextField source="title" />
          </ReferenceField>
        </ReferenceField>

        <NumberField source="order" />
      </Datagrid>
    </List>
  );
};
