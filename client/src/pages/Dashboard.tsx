import { useEffect, useState } from 'react';
import { Calendar, Share, Upload, Play, ArrowRight, Menu, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Header from '@/components/Header';
import { 
  fetchUser, 
  fetchInterviews, 
  fetchClips, 
  fetchLifeGraph, 
  fetchPeople,
  User,
  Interview,
  Clip,
  LifeGraphEra,
  Person
} from '@/lib/api';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [clips, setClips] = useState<Clip[]>([]);
  const [lifeGraph, setLifeGraph] = useState<LifeGraphEra[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAction, setSelectedAction] = useState(1);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userData, interviewsData, clipsData, lifeGraphData, peopleData] = await Promise.all([
          fetchUser(),
          fetchInterviews(),
          fetchClips(),
          fetchLifeGraph(),
          fetchPeople()
        ]);
        
        setUser(userData);
        setInterviews(interviewsData);
        setClips(clipsData);
        setLifeGraph(lifeGraphData);
        setPeople(peopleData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleComingSoon = (feature: string) => {
    alert(`Coming soon: ${feature}`);
  };

  // Define the actions for the "What to do next" section
  const actions = [
    {
      id: 1,
      title: 'Start "Your Life Story" interview',
      completed: false,
      rightPanel: {
        title: 'Interview: Your life story',
        description: 'A chapter-by-chapter journey through your life, from childhood to today.',
        image: '📚',
        buttonText: 'Schedule',
        duration: '1 hr',
        prepItems: [
          'Jot down 3–5 life events you often tell stories about',
          'Look through old photo albums or keepsakes',
          'Ask loved ones what moments they remember most about you',
          'Think about "firsts" — first job, first home, first big decision',
          'Remember challenges you overcame and what they taught you'
        ]
      }
    },
    {
      id: 2,
      title: 'Complete all introductory interviews',
      completed: true,
      rightPanel: {
        title: 'Introductory Interviews',
        description: 'Complete your profile with basic information interviews.',
        image: '✅',
        buttonText: 'Continue',
        duration: '30 min each',
        prepItems: [
          'Basic personal information',
          'Family background',
          'Career highlights',
          'Personal interests'
        ]
      }
    },
    {
      id: 3,
      title: 'Share a Memory',
      completed: false,
      rightPanel: {
        title: 'Share a Memory',
        description: 'Share a special moment or story with your family.',
        image: '📝',
        buttonText: 'Start Sharing',
        duration: '15 min',
        prepItems: [
          'Think of a meaningful moment',
          'Consider who was involved',
          'Remember the details and emotions',
          'Choose photos if available'
        ]
      }
    },
    {
      id: 4,
      title: 'Upload a Memory',
      completed: false,
      rightPanel: {
        title: 'Upload a Memory',
        description: 'Upload photos, videos, or documents to preserve memories.',
        image: '📁',
        buttonText: 'Upload Files',
        duration: '10 min',
        prepItems: [
          'Gather photos or videos',
          'Scan important documents',
          'Organize by date or event',
          'Add descriptions'
        ]
      }
    },
    {
      id: 5,
      title: 'Book Additional Interview',
      completed: false,
      rightPanel: {
        title: 'Book Additional Interview',
        description: 'Schedule follow-up interviews for deeper storytelling.',
        image: '📅',
        buttonText: 'Book Now',
        duration: '1 hr',
        prepItems: [
          'Review previous interviews',
          'Think of untold stories',
          'Prepare questions',
          'Schedule convenient time'
        ]
      }
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Family': 'bg-accent/10 text-accent',
      'Childhood': 'bg-primary/10 text-primary', 
      'Love': 'bg-accent/10 text-accent',
      'Career': 'bg-secondary/10 text-secondary'
    };
    return colors[category as keyof typeof colors] || 'bg-neutral-100 text-neutral-600';
  };

  const getEraColor = (color: string, completed: boolean) => {
    if (!completed) return 'bg-neutral-100 text-neutral-400';
    
    const colors = {
      'primary': 'bg-primary/10 text-primary',
      'secondary': 'bg-secondary/10 text-secondary', 
      'accent': 'bg-accent/10 text-accent',
      'neutral': 'bg-neutral-100 text-neutral-600'
    };
    return colors[color as keyof typeof colors] || 'bg-neutral-100 text-neutral-600';
  };

  const getPersonColor = (color: string) => {
    const colors = {
      'primary': 'bg-primary/10 text-primary',
      'secondary': 'bg-secondary/10 text-secondary',
      'accent': 'bg-accent/10 text-accent', 
      'neutral': 'bg-neutral-100 text-neutral-600'
    };
    return colors[color as keyof typeof colors] || 'bg-neutral-100 text-neutral-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-neutral-200 rounded w-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-neutral-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-senior">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Personalized Greeting */}
        <section className="mb-12 text-center" aria-labelledby="greeting-heading">
          <h1 
            id="greeting-heading" 
            className="text-4xl md:text-5xl font-bold text-neutral-800 mb-2 high-contrast"
            data-testid="text-greeting"
          >
            Hi {user?.name}, welcome
          </h1>
          <p className="text-4xl md:text-5xl font-bold text-neutral-800 high-contrast">
            to your <span className="italic">memora</span>
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* What to Do Next */}
            <section aria-labelledby="todo-heading" className="mb-8">
              <Card className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 min-h-[400px]">
                    {/* Left Side - Actions List */}
                    <div className="p-6 border-r border-neutral-200">
                      <h2 
                        id="todo-heading" 
                        className="text-lg font-medium text-neutral-600 mb-1"
                        data-testid="heading-who-is-john"
                      >
                        Who is {user?.name}?
                      </h2>
                      <div className="space-y-2">
                        {actions.map((action) => (
                          <button
                            key={action.id}
                            onClick={() => setSelectedAction(action.id)}
                            className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center justify-between focus-visible tap-target ${
                              selectedAction === action.id 
                                ? 'bg-neutral-100 border border-neutral-200' 
                                : 'hover:bg-neutral-50'
                            }`}
                            data-testid={`button-action-${action.id}`}
                          >
                            <span className="text-neutral-800 font-medium">{action.title}</span>
                            {action.completed && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Right Side - Selected Action Details */}
                    <div className="p-6 bg-neutral-50">
                      {(() => {
                        const currentAction = actions.find(a => a.id === selectedAction);
                        if (!currentAction) return null;
                        
                        return (
                          <div className="h-full flex flex-col">
                            {/* Icon/Image */}
                            <div className="w-20 h-20 bg-neutral-200 rounded-xl flex items-center justify-center mb-6">
                              <div className="text-3xl">{currentAction.rightPanel.image}</div>
                            </div>

                            {/* Title and Description */}
                            <h3 
                              className="text-2xl font-bold text-neutral-800 mb-2 high-contrast"
                              data-testid="text-action-title"
                            >
                              {currentAction.rightPanel.title}
                            </h3>
                            <p className="text-neutral-600 mb-6 text-lg">{currentAction.rightPanel.description}</p>

                            {/* How to prep section */}
                            <div className="mb-6 flex-grow">
                              <h4 className="font-semibold text-neutral-800 mb-3">How to prep (optional)</h4>
                              <ul className="space-y-2">
                                {currentAction.rightPanel.prepItems.map((item, index) => (
                                  <li key={index} className="flex items-start">
                                    <span className="text-neutral-400 mr-2">•</span>
                                    <span className="text-neutral-700">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* CTA Button and Duration */}
                            <div className="space-y-3">
                              <Button 
                                className="w-full bg-neutral-800 hover:bg-neutral-900 text-white rounded-lg py-3 text-lg font-medium focus-visible tap-target"
                                onClick={() => handleComingSoon(currentAction.rightPanel.buttonText)}
                                data-testid="button-action-cta"
                              >
                                📅 {currentAction.rightPanel.buttonText}
                              </Button>
                              <div className="flex items-center justify-center text-neutral-600">
                                <Clock className="w-4 h-4 mr-2" />
                                <span>Duration: {currentAction.rightPanel.duration}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Your Interviews */}
            <section aria-labelledby="interviews-heading">
              <div className="flex justify-between items-center mb-6">
                <h2 
                  id="interviews-heading" 
                  className="text-2xl font-semibold text-neutral-800 high-contrast"
                  data-testid="heading-interviews"
                >
                  Your Interviews
                </h2>
                <span className="text-neutral-500" data-testid="text-interview-count">
                  {interviews.length} recordings
                </span>
              </div>
              
              {interviews.length === 0 ? (
                <Card className="p-8 text-center">
                  <CardContent>
                    <div className="w-16 h-16 bg-neutral-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-neutral-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-800 mb-2">No interviews yet</h3>
                    <p className="text-neutral-600 mb-6">Schedule your first interview to start preserving your memories</p>
                    <Button 
                      onClick={() => handleComingSoon('Interview scheduling')}
                      className="tap-target focus-visible"
                      data-testid="button-schedule-first-interview"
                    >
                      Schedule Interview
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {interviews.map((interview, index) => (
                    <Card 
                      key={interview.id}
                      className="bg-white rounded-xl border border-neutral-200 p-6 hover:border-primary hover:shadow-md transition-all duration-200 cursor-pointer focus-visible tap-target"
                      onClick={() => handleComingSoon('Interview playback')}
                      tabIndex={0}
                      role="button"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleComingSoon('Interview playback');
                        }
                      }}
                      data-testid={`card-interview-${index}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 
                            className="text-xl font-semibold text-neutral-800 mb-2 high-contrast"
                            data-testid={`text-interview-title-${index}`}
                          >
                            {interview.title}
                          </h3>
                          <div className="flex flex-wrap gap-4 text-neutral-600 mb-3">
                            <span data-testid={`text-interview-date-${index}`}>
                              Recorded on {interview.date}
                            </span>
                            <span data-testid={`text-interview-duration-${index}`}>
                              Duration: {interview.duration}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-secondary rounded-full mr-2"></div>
                            <span 
                              className="text-secondary font-medium"
                              data-testid={`text-interview-status-${index}`}
                            >
                              {interview.status}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <img 
                            src={interview.thumbnail}
                            alt="Interview thumbnail" 
                            className="w-20 h-14 rounded-lg object-cover"
                            data-testid={`img-interview-thumbnail-${index}`}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Memories */}
            <section aria-labelledby="memories-heading">
              <div className="flex justify-between items-center mb-4">
                <h2 
                  id="memories-heading" 
                  className="text-2xl font-semibold text-neutral-800 high-contrast"
                  data-testid="heading-memories"
                >
                  Memories
                </h2>
                <button
                  className="text-neutral-600 hover:text-neutral-800 font-medium text-sm focus-visible"
                  onClick={() => handleComingSoon('View all memories')}
                  data-testid="button-view-all-memories"
                >
                  View all
                </button>
              </div>
              
              {/* Tag filters */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="secondary" className="bg-neutral-800 text-white">Recently added</Badge>
                <Badge variant="outline" className="border-neutral-300 text-neutral-600">Childhood</Badge>
                <Badge variant="outline" className="border-neutral-300 text-neutral-600">Adolescence</Badge>
                <Badge variant="outline" className="border-neutral-300 text-neutral-600">Adulthood</Badge>
                <Badge variant="outline" className="border-neutral-300 text-neutral-600">90s</Badge>
                <Badge variant="outline" className="border-neutral-300 text-neutral-600">Family trips</Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-dashed border-neutral-300 text-neutral-600 hover:border-neutral-400 h-6 px-2 text-xs"
                  onClick={() => handleComingSoon('Define new filter')}
                  data-testid="button-define-filter"
                >
                  + Define new filter
                </Button>
              </div>
              
              {clips.length === 0 ? (
                <Card className="p-8 text-center">
                  <CardContent>
                    <div className="w-16 h-16 bg-neutral-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-neutral-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-800 mb-2">No memories yet</h3>
                    <p className="text-neutral-600 mb-6">Your interview clips will appear here once processed</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
                  {clips.map((clip, index) => (
                    <Card 
                      key={clip.id}
                      className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-primary hover:shadow-md transition-all duration-200 cursor-pointer focus-visible tap-target flex-shrink-0 w-64 p-0"
                      onClick={() => handleComingSoon('Memory viewer')}
                      tabIndex={0}
                      role="button"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleComingSoon('Memory viewer');
                        }
                      }}
                      data-testid={`card-memory-${index}`}
                    >
                      <div className="relative h-80 rounded-xl overflow-hidden">
                        <img 
                          src={clip.thumbnail}
                          alt="Memory thumbnail" 
                          className="w-full h-full object-cover"
                          data-testid={`img-memory-thumbnail-${index}`}
                        />
                        {/* Gradient overlay for text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        
                        {/* Duration badge */}
                        <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          {clip.duration}
                        </div>
                        
                        {/* Title overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 
                            className="text-white font-semibold text-lg leading-tight"
                            data-testid={`text-memory-title-${index}`}
                          >
                            {clip.title}
                          </h3>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            
            {/* Life Graph Snapshot */}
            <section aria-labelledby="lifegraph-heading">
              <h2 
                id="lifegraph-heading" 
                className="text-2xl font-semibold text-neutral-800 mb-6 high-contrast"
                data-testid="heading-life-graph"
              >
                Life Graph
              </h2>
              <Card className="bg-white rounded-xl border border-neutral-200 p-6">
                <CardContent className="p-0">
                  <div className="space-y-6">
                    {lifeGraph.map((era, index) => (
                      <div 
                        key={era.id} 
                        className={`flex items-center justify-between ${!era.completed ? 'opacity-60' : ''}`}
                        data-testid={`item-life-graph-${index}`}
                      >
                        <div className="flex items-center">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${getEraColor(era.color, era.completed)}`}>
                            <span className={`font-semibold ${era.completed ? `text-${era.color}` : 'text-neutral-400'}`}>
                              {era.decade}
                            </span>
                          </div>
                          <div>
                            <h3 
                              className={`font-semibold ${era.completed ? 'text-neutral-800' : 'text-neutral-400'}`}
                              data-testid={`text-era-title-${index}`}
                            >
                              {era.title}
                            </h3>
                            <p 
                              className={`text-sm ${era.completed ? 'text-neutral-600' : 'text-neutral-400'}`}
                              data-testid={`text-era-description-${index}`}
                            >
                              {era.description}
                            </p>
                          </div>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${era.completed ? `bg-${era.color}` : 'bg-neutral-300'}`}></div>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="ghost"
                    className="w-full mt-6 text-primary font-medium hover:text-primary/80 transition-colors focus-visible tap-target"
                    onClick={() => handleComingSoon('Full life graph')}
                    data-testid="button-view-full-life-graph"
                  >
                    View Full Life Graph <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </section>

            {/* People Connections */}
            <section aria-labelledby="people-heading">
              <h2 
                id="people-heading" 
                className="text-2xl font-semibold text-neutral-800 mb-6 high-contrast"
                data-testid="heading-people"
              >
                People in Your Stories
              </h2>
              <Card className="bg-white rounded-xl border border-neutral-200 p-6">
                <CardContent className="p-0">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {people.map((person, index) => (
                      <Badge 
                        key={person.id}
                        variant="secondary" 
                        className={`${getPersonColor(person.color)} px-3 py-2 rounded-full text-sm font-medium`}
                        data-testid={`badge-person-${index}`}
                      >
                        {person.name}
                      </Badge>
                    ))}
                  </div>
                  
                  <p className="text-sm text-neutral-600 mb-4" data-testid="text-people-count">
                    {people.length} people mentioned across your interviews
                  </p>
                  
                  <Button 
                    variant="ghost"
                    className="w-full text-primary font-medium hover:text-primary/80 transition-colors focus-visible tap-target"
                    onClick={() => handleComingSoon('People connections')}
                    data-testid="button-view-all-connections"
                  >
                    View All Connections <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
