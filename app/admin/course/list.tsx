import { Datagrid, List, TextField } from "react-admin"
import TruncatedUrlField from "../column"

export const CourseList=()=>{
    return (
        <List>
            <Datagrid rowClick="edit">
                <TextField source="id"/>
                <TextField source="title"/>
                <TextField source="imageSrc"/>
                <TruncatedUrlField source="imageSrc" />
                

            </Datagrid>
        </List>
    )
}