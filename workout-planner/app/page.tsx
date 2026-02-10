'use client';

import { useState } from 'react';

type Exercise = {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  duration?: string;
};

type Workout = {
  exercises: Exercise[];
};

type WeekSchedule = {
  [key: string]: Workout;
};

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Home() {
  const [schedule, setSchedule] = useState<WeekSchedule>({
    Monday: { exercises: [] },
    Tuesday: { exercises: [] },
    Wednesday: { exercises: [] },
    Thursday: { exercises: [] },
    Friday: { exercises: [] },
    Saturday: { exercises: [] },
    Sunday: { exercises: [] },
  });

  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [newExercise, setNewExercise] = useState({
    name: '',
    sets: '',
    reps: '',
    duration: '',
  });

  const addExercise = () => {
    if (newExercise.name.trim()) {
      const exercise: Exercise = {
        id: Date.now().toString(),
        name: newExercise.name,
        sets: newExercise.sets ? parseInt(newExercise.sets) : undefined,
        reps: newExercise.reps ? parseInt(newExercise.reps) : undefined,
        duration: newExercise.duration || undefined,
      };

      setSchedule({
        ...schedule,
        [selectedDay]: {
          exercises: [...schedule[selectedDay].exercises, exercise],
        },
      });

      setNewExercise({ name: '', sets: '', reps: '', duration: '' });
      setShowAddExercise(false);
    }
  };

  const removeExercise = (day: string, exerciseId: string) => {
    setSchedule({
      ...schedule,
      [day]: {
        exercises: schedule[day].exercises.filter((ex) => ex.id !== exerciseId),
      },
    });
  };

  const copyDay = (fromDay: string, toDay: string) => {
    setSchedule({
      ...schedule,
      [toDay]: {
        exercises: [...schedule[fromDay].exercises.map(ex => ({...ex, id: Date.now().toString() + Math.random()}))],
      },
    });
  };

  const clearDay = (day: string) => {
    setSchedule({
      ...schedule,
      [day]: { exercises: [] },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pb-20">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">💪 Workout Planner</h1>
          <p className="text-sm text-gray-600">Plan your weekly fitness routine</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Day Selector */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex overflow-x-auto gap-2 pb-2">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex-shrink-0 px-4 py-2 rounded-full font-medium transition-all ${
                  selectedDay === day
                    ? 'bg-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* Day Actions */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3">{selectedDay}</h2>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setShowAddExercise(true)}
              className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              + Add Exercise
            </button>
            <button
              onClick={() => clearDay(selectedDay)}
              className="bg-red-100 text-red-600 py-2 px-4 rounded-lg font-medium hover:bg-red-200 transition-colors"
            >
              Clear
            </button>
          </div>

          {/* Copy Day Dropdown */}
          <select
            onChange={(e) => {
              if (e.target.value) {
                copyDay(e.target.value, selectedDay);
                e.target.value = '';
              }
            }}
            className="w-full p-2 border border-gray-300 rounded-lg text-sm text-gray-700"
            defaultValue=""
          >
            <option value="" disabled>
              Copy from another day...
            </option>
            {daysOfWeek
              .filter((day) => day !== selectedDay)
              .map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
          </select>
        </div>

        {/* Add Exercise Modal */}
        {showAddExercise && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Add Exercise</h3>
              <input
                type="text"
                placeholder="Exercise name"
                value={newExercise.name}
                onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg mb-3 text-gray-800"
              />
              <div className="grid grid-cols-2 gap-3 mb-4">
                <input
                  type="number"
                  placeholder="Sets"
                  value={newExercise.sets}
                  onChange={(e) => setNewExercise({ ...newExercise, sets: e.target.value })}
                  className="p-3 border border-gray-300 rounded-lg text-gray-800"
                />
                <input
                  type="number"
                  placeholder="Reps"
                  value={newExercise.reps}
                  onChange={(e) => setNewExercise({ ...newExercise, reps: e.target.value })}
                  className="p-3 border border-gray-300 rounded-lg text-gray-800"
                />
              </div>
              <input
                type="text"
                placeholder="Duration (e.g., 30 min)"
                value={newExercise.duration}
                onChange={(e) => setNewExercise({ ...newExercise, duration: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-gray-800"
              />
              <div className="flex gap-3">
                <button
                  onClick={addExercise}
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowAddExercise(false);
                    setNewExercise({ name: '', sets: '', reps: '', duration: '' });
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exercise List */}
        <div className="space-y-3">
          {schedule[selectedDay].exercises.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-400 text-lg">No exercises planned</p>
              <p className="text-gray-400 text-sm mt-2">Tap &quot;Add Exercise&quot; to get started</p>
            </div>
          ) : (
            schedule[selectedDay].exercises.map((exercise) => (
              <div
                key={exercise.id}
                className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">{exercise.name}</h3>
                  <div className="flex gap-4 mt-1 text-sm text-gray-600">
                    {exercise.sets && <span>Sets: {exercise.sets}</span>}
                    {exercise.reps && <span>Reps: {exercise.reps}</span>}
                    {exercise.duration && <span>Duration: {exercise.duration}</span>}
                  </div>
                </div>
                <button
                  onClick={() => removeExercise(selectedDay, exercise.id)}
                  className="ml-4 text-red-500 hover:text-red-700 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {/* Weekly Overview */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-4">
          <h3 className="font-bold text-gray-800 mb-3">Weekly Overview</h3>
          <div className="space-y-2">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
              >
                <span className="font-medium text-gray-700">{day}</span>
                <span className="text-sm text-gray-600">
                  {schedule[day].exercises.length} exercise{schedule[day].exercises.length !== 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
