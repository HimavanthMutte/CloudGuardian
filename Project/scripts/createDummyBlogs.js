const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cloudguardian';

// Define schemas (since we can't import models in a script easily)
const BlogSchema = new mongoose.Schema({
    title: String,
    content: String,
    excerpt: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    authorName: String,
    coverImage: String,
    tags: [String],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
    email: String,
    passwordHash: String,
    role: String,
    displayName: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
const User = mongoose.models.User || mongoose.model('User', UserSchema);

const dummyBlogs = [
    {
        title: "Cloud Security Best Practices for 2024",
        content: `In today's rapidly evolving threat landscape, securing your cloud infrastructure has never been more critical. This comprehensive guide explores the essential security practices that every organization should implement to protect their cloud resources.

## Understanding Cloud Security

Cloud security involves protecting data, applications, and infrastructure in cloud computing environments. Unlike traditional on-premises security, cloud security presents unique challenges due to the shared responsibility model between cloud providers and customers.

## Key Best Practices

### 1. Implement Strong Identity and Access Management (IAM)
- Use multi-factor authentication (MFA) for all users
- Follow the principle of least privilege
- Regularly audit and review access permissions
- Implement role-based access control (RBAC)

### 2. Encrypt Data at Rest and in Transit
- Use strong encryption protocols (AES-256)
- Implement TLS/SSL for data in transit
- Manage encryption keys securely using key management services

### 3. Regular Security Assessments
- Conduct penetration testing
- Perform vulnerability assessments
- Use automated security scanning tools
- Monitor for security misconfigurations

### 4. Implement Network Segmentation
- Use virtual private clouds (VPCs)
- Configure security groups properly
- Implement network access control lists (NACLs)

### 5. Enable Logging and Monitoring
- Centralize log collection
- Set up real-time alerts for suspicious activities
- Use SIEM tools for log analysis
- Maintain audit trails

## Conclusion

Cloud security is an ongoing process that requires continuous monitoring, assessment, and improvement. By following these best practices, organizations can significantly reduce their risk exposure and protect their valuable assets in the cloud.`,
        excerpt: "Essential security practices every organization should implement to protect their cloud resources in 2024.",
        coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
        tags: ["cloud", "security", "best-practices"]
    },
    {
        title: "Understanding Zero Trust Architecture",
        content: `Zero Trust Architecture (ZTA) represents a paradigm shift in cybersecurity, moving away from the traditional "castle-and-moat" approach to a more granular, verification-based security model.

## What is Zero Trust?

The core principle of Zero Trust is simple: "Never trust, always verify." This means that no user, device, or network should be trusted by default, even if they're inside the organization's network perimeter.

## Core Principles of Zero Trust

### 1. Verify Explicitly
Always authenticate and authorize based on all available data points, including:
- User identity
- Device health
- Location
- Data classification
- Anomaly detection

### 2. Use Least Privilege Access
Limit user access with Just-In-Time and Just-Enough-Access (JIT/JEA):
- Risk-based adaptive policies
- Data protection through encryption
- Analytics to improve security posture

### 3. Assume Breach
Minimize blast radius and segment access:
- Segment networks by gateways
- Use end-to-end encryption
- Implement continuous monitoring
- Get visibility and drive threat detection

## Implementing Zero Trust

### Step 1: Identify Your Protect Surface
Determine what data, applications, assets, and services need protection.

### Step 2: Map Transaction Flows
Understand how traffic moves across your network to protect valuable resources.

### Step 3: Build a Zero Trust Network
Create a micro-perimeter around your protect surface.

### Step 4: Create Zero Trust Policy
Define who should have access to what resources under which conditions.

### Step 5: Monitor and Maintain
Continuously inspect and log all traffic, implement analytics, and improve security over time.

## Benefits of Zero Trust

- Enhanced security posture
- Reduced attack surface
- Better compliance
- Improved visibility
- Protection against insider threats

Zero Trust is not a single technology but a holistic approach to network security. As cyber threats continue to evolve, adopting Zero Trust Architecture becomes increasingly essential for organizations of all sizes.`,
        excerpt: "A comprehensive guide to Zero Trust Architecture and how it revolutionizes network security by verifying every access request.",
        coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
        tags: ["zero-trust", "architecture", "network-security"]
    },
    {
        title: "Incident Response: A Strategic Approach",
        content: `In the world of cybersecurity, it's not a matter of if you'll face a security incident, but when. Having a well-defined incident response strategy can mean the difference between a minor disruption and a catastrophic breach.

## What is Incident Response?

Incident response is a structured approach to addressing and managing the aftermath of a security breach or cyberattack. The goal is to handle the situation in a way that limits damage and reduces recovery time and costs.

## The Incident Response Lifecycle

### 1. Preparation
The foundation of effective incident response:
- Develop and document IR policies
- Assemble and train your incident response team
- Deploy monitoring and detection tools
- Conduct regular security awareness training
- Establish communication protocols

### 2. Identification
Detecting and determining the scope of an incident:
- Monitor security alerts and events
- Analyze network traffic patterns
- Review system logs
- Validate potential security incidents
- Document initial findings

### 3. Containment
Limiting the spread and impact:
- Short-term containment (isolate affected systems)
- Long-term containment (apply patches, change credentials)
- Preserve evidence for analysis
- Maintain business operations where possible

### 4. Eradication
Removing the threat:
- Identify and eliminate the root cause
- Remove malware and malicious artifacts
- Close vulnerabilities that were exploited
- Strengthen defenses

### 5. Recovery
Restoring systems to normal operations:
- Restore systems from clean backups
- Rebuild compromised systems
- Verify system integrity
- Monitor for signs of persistence
- Gradually return to normal operations

### 6. Lessons Learned
Improving future response:
- Conduct post-incident review
- Document what happened and how it was handled
- Identify areas for improvement
- Update IR plans and procedures
- Share knowledge with the team

## Best Practices

### Build a Strong IR Team
Include members from:
- IT/Security teams
- Legal department
- Public relations
- Management
- Human resources

### Use the Right Tools
- SIEM platforms
- Endpoint detection and response (EDR)
- Network analysis tools
- Forensic tools
- Communication platforms

### Practice Makes Perfect
- Conduct tabletop exercises
- Run simulated attacks
- Test your playbooks
- Update procedures based on lessons learned

## Conclusion

Effective incident response requires preparation, quick action, and continuous improvement. By following a structured approach and regularly testing your capabilities, you can minimize the impact of security incidents and strengthen your organization's overall security posture.`,
        excerpt: "Learn how to develop and implement an effective incident response strategy to minimize damage and reduce recovery time.",
        coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
        tags: ["incident-response", "security", "strategy"]
    },
    {
        title: "AI and Machine Learning in Cybersecurity",
        content: `Artificial Intelligence and Machine Learning are revolutionizing cybersecurity, offering powerful new tools to detect, prevent, and respond to cyber threats at unprecedented speed and scale.

## The Role of AI in Cybersecurity

AI and ML technologies are transforming how organizations approach security by:
- Analyzing vast amounts of data in real-time
- Identifying patterns and anomalies
- Automating threat detection and response
- Predicting future attack vectors
- Reducing false positives

## Key Applications

### 1. Threat Detection and Prevention
AI-powered systems can:
- Identify malware and ransomware
- Detect phishing attempts
- Recognize suspicious network traffic
- Identify zero-day vulnerabilities
- Predict attack patterns

### 2. Behavioral Analytics
Machine learning algorithms analyze user and entity behavior to:
- Establish baseline normal behavior
- Detect anomalies indicating compromised accounts
- Identify insider threats
- Prevent data exfiltration

### 3. Automated Response
AI enables rapid response through:
- Automated threat containment
- Dynamic policy enforcement
- Intelligent alert prioritization
- Orchestrated incident response

### 4. Vulnerability Management
ML helps in:
- Prioritizing vulnerability remediation
- Predicting exploitability
- Identifying attack paths
- Optimizing patch management

## Benefits of AI in Security

### Enhanced Detection Capabilities
- Process millions of events per second
- Identify subtle indicators of compromise
- Detect previously unknown threats
- Adapt to evolving attack techniques

### Improved Efficiency
- Reduce analyst workload
- Automate routine tasks
- Faster incident response
- Better resource allocation

### Predictive Security
- Anticipate future threats
- Proactive defense measures
- Risk-based decision making
- Continuous improvement

## Challenges and Considerations

### Data Quality
AI models require:
- Large datasets for training
- High-quality, labeled data
- Regular model updates
- Diverse attack scenarios

### Adversarial AI
Be aware of:
- AI-powered attacks
- Model poisoning
- Evasion techniques
- Need for AI security

### Human Expertise
Remember that:
- AI augments, not replaces, human analysts
- Expert validation is still critical
- Context understanding remains essential
- Ethical considerations matter

## The Future of AI in Cybersecurity

As we look ahead, AI will become increasingly sophisticated:
- More accurate threat prediction
- Better integration across security tools
- Enhanced explainable AI
- Improved adversarial resilience
- Automated security orchestration

## Conclusion

AI and machine learning are not just buzzwords—they're essential tools in the modern cybersecurity arsenal. By leveraging these technologies effectively while understanding their limitations, organizations can build more robust, adaptive, and intelligent security defenses.`,
        excerpt: "Discover how artificial intelligence and machine learning are transforming threat detection, response, and prevention in cybersecurity.",
        coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
        tags: ["ai", "machine-learning", "automation"]
    },
    {
        title: "Network Security Fundamentals Every Admin Should Know",
        content: `Network security forms the backbone of organizational cybersecurity. Understanding fundamental concepts and implementing proper controls is essential for protecting your infrastructure from modern threats.

## Core Network Security Concepts

### Defense in Depth
Implement multiple layers of security:
- Perimeter security (firewalls, DMZ)
- Network segmentation
- Access controls
- Endpoint protection
- Data encryption

### The CIA Triad
Ensure your network maintains:
- **Confidentiality**: Data accessible only to authorized users
- **Integrity**: Data cannot be modified without detection
- **Availability**: Systems and data accessible when needed

## Essential Security Controls

### 1. Firewalls
Your first line of defense:
- Deploy next-generation firewalls (NGFW)
- Implement both network and host-based firewalls
- Use application-layer filtering
- Maintain proper rule management
- Regular policy reviews

### 2. Intrusion Detection/Prevention Systems (IDS/IPS)
Monitor and protect your network:
- Deploy signature-based detection
- Implement anomaly-based detection
- Use behavioral analysis
- Configure appropriate responses
- Regular signature updates

### 3. Virtual Private Networks (VPNs)
Secure remote access:
- Use strong encryption (AES-256)
- Implement multi-factor authentication
- Split-tunneling considerations
- Regular security audits
- Monitor VPN usage

### 4. Network Segmentation
Divide and protect:
- Separate networks by security zones
- Implement VLANs
- Use micro-segmentation
- Control inter-segment communication
- Apply least privilege principles

### 5. Access Control
Manage who gets in:
- Network Access Control (NAC)
- 802.1X authentication
- Port security
- MAC address filtering
- Guest network isolation

## Best Practices

### Regular Patching
- Establish patch management process
- Prioritize critical vulnerabilities
- Test patches before deployment
- Automate where possible
- Track patch compliance

### Monitoring and Logging
- Centralize log collection
- Implement SIEM
- Real-time alerting
- Regular log analysis
- Maintain audit trails

### Security Assessments
- Regular vulnerability scans
- Penetration testing
- Configuration audits
- Compliance checks
- Third-party assessments

### Wireless Security
- Use WPA3 encryption
- Hide SSIDs judiciously
- Implement strong authentication
- Separate guest networks
- Monitor for rogue access points

## Common Threats and Mitigation

### DDoS Attacks
Protection strategies:
- Rate limiting
- Traffic filtering
- Content Delivery Networks (CDN)
- DDoS mitigation services
- Incident response plan

### Man-in-the-Middle Attacks
Prevention measures:
- Use encryption (TLS/SSL)
- Implement certificate pinning
- Deploy DNSSEC
- Monitor for ARP spoofing
- Educate users

### Malware and Ransomware
Defense tactics:
- Anti-malware solutions
- Email filtering
- Web filtering
- Application whitelisting
- Regular backups

## Conclusion

Network security is not a one-time implementation but an ongoing process. By understanding these fundamentals and consistently applying best practices, administrators can build resilient networks capable of withstanding modern cyber threats.

Remember: security is only as strong as its weakest link. Regular training, updates, and vigilance are key to maintaining a secure network environment.`,
        excerpt: "Master the essential network security concepts and controls every system administrator needs to protect infrastructure.",
        coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
        tags: ["network", "security", "fundamentals"]
    }
];

async function createDummyBlogs() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected successfully!');

        // Find a user to be the author (or create a dummy one)
        let author = await User.findOne({ role: 'user' });

        if (!author) {
            console.log('No user found, creating dummy user...');
            const hashedPassword = await bcrypt.hash('password123', 10);
            author = await User.create({
                email: 'blogger@cloudguardian.com',
                passwordHash: hashedPassword,
                role: 'user',
                displayName: 'Security Blogger'
            });
            console.log('Dummy user created!');
        }

        console.log(`Using author: ${author.displayName || author.email}`);

        // Delete existing blogs
        await Blog.deleteMany({});
        console.log('Cleared existing blogs');

        // Create dummy blogs
        const blogsToCreate = dummyBlogs.map(blog => ({
            ...blog,
            author: author._id,
            authorName: author.displayName || author.email
        }));

        const createdBlogs = await Blog.insertMany(blogsToCreate);
        console.log(`\n✅ Successfully created ${createdBlogs.length} dummy blog posts!`);

        createdBlogs.forEach((blog, index) => {
            console.log(`${index + 1}. ${blog.title}`);
        });

        mongoose.disconnect();
        console.log('\nDisconnected from database');

    } catch (error) {
        console.error('Error creating dummy blogs:', error);
        process.exit(1);
    }
}

createDummyBlogs();
