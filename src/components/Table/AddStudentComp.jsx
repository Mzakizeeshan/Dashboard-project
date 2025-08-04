import AddStudent from "../Portal/Add-student";
import Layout from "../Sidebar/Layout";
import StudentList from "./Student-list";


const AddTrainerComp = () => {

  return <>
  <Layout>
    <div className="flex justify-center items-center p-2">
        <AddStudent/>
    </div>
    <div className="p-2">
        <StudentList/>
    </div>
  </Layout>
  </>;
};

export default AddTrainerComp;
