// import React from 'react'
// import { mockUsers } from './Constant/mockUsers'

// const UsersDetails = () => {
//   return (
//     <>
//        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {mockUsers.map((user) => (
//                   <div
//                     key={user.id}
//                     className="bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow"
//                   >
//                     {/* User Header */}
//                     <div className="flex items-center gap-4 mb-4">
//                       <img
//                         src={user.image || "/placeholder.svg"}
//                         alt={`${user.firstName} ${user.lastName}`}
//                         className="w-12 h-12 rounded-full object-cover"
//                       />
//                       <div>
//                         <h2 className="text-lg font-semibold text-foreground">
//                           {user.firstName} {user.lastName}
//                         </h2>
//                         <p className="text-sm text-muted-foreground">
//                           @{user.username}
//                         </p>
//                       </div>
//                     </div>
      
//                     {/* User Details */}
//                     <div className="space-y-3 text-sm">
//                       <div>
//                         <p className="text-muted-foreground mb-1">Email</p>
//                         <p className="text-foreground break-all">{user.email}</p>
//                       </div>
//                       <div>
//                         <p className="text-muted-foreground mb-1">Phone</p>
//                         <p className="text-foreground">{user.phone}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//     </>
//   )
// }

// export default UsersDetails
