import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";


// const healthCheck = (req, res)=>{
//  try{
//   res.status(200)
//   .json((new ApiResponse(200, {message:"my message is running"})));
// }
// catch(error){}
// };


//BETTER APPROACH TO AVOID MULTIPLE TRY OR CATCH
 const healthCheck = asyncHandler((req, res) => {
  res.status(200).json({message:"my message is running"});
 });
export {healthCheck};