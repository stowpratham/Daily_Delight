import React from 'react'

const team = [
  {name:'Jamie', role:'Founder'},
  {name:'Lina', role:'Head Baker'},
  {name:'Team', role:'Cafe Staff'}
]

export default function Team(){
  return (
    <main className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold">Meet Our Team</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {team.map(t=> (
          <div key={t.name} className="p-4 bg-white rounded shadow text-center">
            <div className="h-36 w-36 bg-soft-grey rounded-full mx-auto mb-3"></div>
            <h4 className="font-semibold">{t.name}</h4>
            <div className="text-sm text-gray-600">{t.role}</div>
            <p className="text-sm text-gray-600 mt-2">Short intro about {t.name}.</p>
          </div>
        ))}
      </div>
    </main>
  )
}
