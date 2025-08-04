import AddTrainer from "../Portal/Add-trainer";
import Layout from "../Sidebar/Layout";
import TrainerList from "./Trainer-list";


const AddTrainerComp = () => {

  return <>
  <Layout>
    <div className="flex justify-center items-center p-2">
        <AddTrainer/>
    </div>
    <div className="p-2">
        <TrainerList/>
    </div>
  </Layout>
  </>;
};

export default AddTrainerComp;
