-- Insert sample company data
INSERT INTO companies (name, description, website_url) VALUES 
('NEP Group', 'Leading provider of comprehensive solutions for broadcast and media production', 'https://www.nepgroup.com');

-- Insert sample solutions
INSERT INTO solutions (title, description, slug, featured) VALUES 
('Broadcast Services', 'Comprehensive broadcast production and technical services for live events and studio productions', 'broadcast-services', true),
('Remote Production', 'Cutting-edge remote production solutions that reduce costs while maintaining quality', 'remote-production', true),
('Systems Integration', 'Custom-designed technical systems and infrastructure for broadcast facilities', 'systems-integration', true),
('Equipment Rental', 'Professional broadcast equipment rental with technical support', 'equipment-rental', false),
('Post Production', 'Complete post-production services from editing to final delivery', 'post-production', false),
('Streaming Solutions', 'End-to-end streaming and digital distribution services', 'streaming-solutions', true);

-- Insert sample markets
INSERT INTO markets (title, description, slug) VALUES 
('Sports Broadcasting', 'Comprehensive solutions for live sports production and distribution', 'sports-broadcasting'),
('Entertainment', 'Technical services for entertainment programming and live events', 'entertainment'),
('News & Current Affairs', 'Reliable broadcast solutions for news organizations and current affairs programming', 'news-current-affairs'),
('Corporate Communications', 'Professional video production and streaming for corporate events and communications', 'corporate-communications');

-- Insert sample team members
INSERT INTO team_members (name, position, bio, featured) VALUES 
('John Smith', 'Chief Executive Officer', 'John brings over 20 years of experience in broadcast technology and media production.', true),
('Sarah Johnson', 'Chief Technology Officer', 'Sarah leads our technical innovation and oversees all engineering operations.', true),
('Michael Brown', 'VP of Operations', 'Michael manages our global operations and ensures seamless service delivery.', true),
('Emily Davis', 'Head of Business Development', 'Emily drives strategic partnerships and new business opportunities.', false);

-- Insert sample resources
INSERT INTO resources (title, description, type, slug) VALUES 
('The Future of Remote Production', 'Exploring how remote production is transforming the broadcast industry', 'article', 'future-remote-production'),
('NEP Group Expands European Operations', 'Company announces new facilities and partnerships across Europe', 'news', 'nep-expands-european-operations'),
('Case Study: Olympic Games Coverage', 'How NEP Group delivered comprehensive coverage for major sporting events', 'case_study', 'olympic-games-coverage'),
('Best Practices in Broadcast Technology', 'Technical whitepaper on modern broadcast infrastructure', 'whitepaper', 'broadcast-technology-best-practices');
