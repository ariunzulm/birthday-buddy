"use client";
import { useState } from "react";

const peopleData = [
  {
    id: 1,
    name: "Bertie Yates",
    imageURl: "https://www.course-api.com/images/people/person-1.jpeg",
    age: 29,
  },
  {
    id: 2,
    name: "Hester Hogan",
    imageURl: "https://www.course-api.com/images/people/person-2.jpeg",
    age: 32,
  },
  {
    id: 3,
    name: "Larry Little",
    imageURl: "https://www.course-api.com/images/people/person-3.jpeg",
    age: 36,
  },
  {
    id: 4,
    name: "Sean Walsh",
    imageURl: "https://www.course-api.com/images/people/person-4.jpeg",
    age: 34,
  },
  {
    id: 5,
    name: "Lola Gardner",
    imageURl: "https://www.course-api.com/images/people/person-5.jpeg",
    age: 29,
  },
];

export default function Page() {
  const [people, setPeople] = useState(peopleData);

  return (
    <div className="bg-fuchsia-100 h-screen flex items-center justify-center">
      <div className="bg-white w-134 h-fit p-10  ">
        <h1 className="text-3xl font-medium mb-8">
          {people.length} Birthdays Today
        </h1>
        <div className="flex flex-col gap-4">
          <BirthdayBuddyList people={people} />
          <ClearButtton setPeople={setPeople} />
        </div>
      </div>
    </div>
  );
}

const BirthdayBuddyList = ({ people }) => {
  
  return people.map((person) => {
    const { id, name, imageURl, age } = person;
    return (
      <div key={id} className="flex items-center gap-4">
        <img
          className="w-18.75 h-18.75 rounded-full object-cover"
          src={imageURl}
          alt={"Photo of" + name}
        />
        <div>
          <h3 className="text-2xl mb-2 text-grey-900 font-medium">{name}</h3>
          <p className="text-[#64748b]">{age} years</p>
        </div>
      </div>
    );
  });
};

const ClearButtton = ({ setPeople }) => {
  return (
    <button
      onClick={() => setPeople([])}
      className="bg-[#d946ef] w-full text-white text-xs py-1.5 px-3 font-normal"
    >
      Clear All
    </button>
  );
};
