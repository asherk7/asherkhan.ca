export interface Experience {
  title: string
  company: string
  type?: string
  location: string
  start: string
  end: string
  point: string
  point2?: string
}

export interface Education {
  degree: string
  school: string
  start: string
  end: string
  achievements?: string
  activities?: string
}

export interface Research {
  title: string
  authorship: string
  venue: string
  code: string
}
