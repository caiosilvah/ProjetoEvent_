import axios from "axios";

const apiPorta = "5289";

const apiLocal = `http://localhost:${apiPorta}/api/`

const apiAzure = "https://apieventcaio-dggadef3dkg2emgt.brazilsouth-01.azurewebsites.net/api/";

const api = axios.create({

    baseURL: apiLocal

});

export default api;